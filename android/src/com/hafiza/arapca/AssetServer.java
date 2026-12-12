package com.hafiza.arapca;

import android.app.Activity;
import android.content.res.AssetManager;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * APK içindeki assets/www klasörünü 127.0.0.1 üzerinden sunan küçük HTTP/1.1
 * sunucusu. Her istek ayrı bir iş parçacığında işlenir; bağlantı istek başına
 * bir kez kullanılır (Connection: close) — WebView için bu yeterli.
 */
public class AssetServer {

    private final AssetManager assets;
    private final String rootDir;
    private final int preferredPort;
    private ServerSocket serverSocket;
    private ExecutorService pool;
    private final Map<String, byte[]> cache = new HashMap<>();

    public AssetServer(Activity activity, String rootDir, int preferredPort) {
        this.assets = activity.getAssets();
        this.rootDir = rootDir;
        this.preferredPort = preferredPort;
    }

    public void start() {
        try {
            try {
                serverSocket = new ServerSocket(preferredPort, 64, InetAddress.getByName("127.0.0.1"));
            } catch (IOException busyOrForbidden) {
                serverSocket = new ServerSocket(0, 64, InetAddress.getByName("127.0.0.1"));
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        pool = Executors.newFixedThreadPool(6);
        Thread accept = new Thread(new Runnable() {
            @Override
            public void run() {
                acceptLoop();
            }
        }, "asset-accept");
        accept.setDaemon(true);
        accept.start();
    }

    public int getPort() {
        return serverSocket.getLocalPort();
    }

    public void stop() {
        try {
            if (serverSocket != null) serverSocket.close();
        } catch (IOException ignored) {
        }
        if (pool != null) pool.shutdownNow();
    }

    private void acceptLoop() {
        while (!serverSocket.isClosed()) {
            try {
                final Socket socket = serverSocket.accept();
                pool.execute(new Runnable() {
                    @Override
                    public void run() {
                        handle(socket);
                    }
                });
            } catch (IOException e) {
                if (serverSocket.isClosed()) return;
            }
        }
    }

    private static String readLine(InputStream in) throws IOException {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        int c;
        while ((c = in.read()) != -1) {
            if (c == '\n') break;
            if (c != '\r') buf.write(c);
        }
        if (c == -1 && buf.size() == 0) return null;
        return buf.toString(StandardCharsets.ISO_8859_1.name());
    }

    private void handle(Socket socket) {
        try {
            socket.setSoTimeout(15000);
            InputStream in = socket.getInputStream();
            String requestLine = readLine(in);
            if (requestLine == null) {
                socket.close();
                return;
            }
            // Başlıkları tüket (gövde yok).
            String line;
            int headerCount = 0;
            while ((line = readLine(in)) != null && !line.isEmpty() && headerCount++ < 100) {
                // yoksay
            }

            String[] parts = requestLine.split(" ");
            if (parts.length < 2) {
                socket.close();
                return;
            }
            String method = parts[0];
            String target = parts[1];

            int q = target.indexOf('?');
            if (q >= 0) target = target.substring(0, q);
            int h = target.indexOf('#');
            if (h >= 0) target = target.substring(0, h);

            String path = java.net.URLDecoder.decode(target, "UTF-8");
            if (path.equals("/") || path.isEmpty()) path = "/index.html";
            if (path.contains("..")) {
                send(socket, 400, "text/plain", "Bad Request".getBytes(StandardCharsets.UTF_8));
                return;
            }
            String assetPath = rootDir + path;

            byte[] body;
            try {
                body = load(assetPath);
            } catch (IOException e) {
                send(socket, 404, "text/plain; charset=utf-8",
                        "Not Found".getBytes(StandardCharsets.UTF_8));
                return;
            }

            if ("HEAD".equals(method)) {
                sendHeadersOnly(socket, 200, mimeOf(path), body.length);
                return;
            }
            send(socket, 200, mimeOf(path), body);
        } catch (Exception e) {
            try {
                socket.close();
            } catch (IOException ignored) {
            }
        }
    }

    private byte[] load(String assetPath) throws IOException {
        byte[] cached = cache.get(assetPath);
        if (cached != null) return cached;

        InputStream is = assets.open(assetPath);
        ByteArrayOutputStream out = new ByteArrayOutputStream(Math.max(8192, is.available()));
        byte[] buf = new byte[16384];
        int n;
        while ((n = is.read(buf)) != -1) out.write(buf, 0, n);
        is.close();
        byte[] data = out.toByteArray();
        // Görseller büyük; yalnızca küçük dosyaları bellekte tut.
        if (data.length <= 512 * 1024) cache.put(assetPath, data);
        return data;
    }

    private void sendHeadersOnly(Socket socket, int code, String mime, int length) throws IOException {
        OutputStream out = socket.getOutputStream();
        String head = "HTTP/1.1 " + code + " " + reason(code) + "\r\n"
                + "Content-Type: " + mime + "\r\n"
                + "Content-Length: " + length + "\r\n"
                + "Cache-Control: no-cache\r\n"
                + "Connection: close\r\n\r\n";
        out.write(head.getBytes(StandardCharsets.ISO_8859_1));
        out.flush();
        socket.close();
    }

    private void send(Socket socket, int code, String mime, byte[] body) throws IOException {
        OutputStream out = socket.getOutputStream();
        String head = "HTTP/1.1 " + code + " " + reason(code) + "\r\n"
                + "Content-Type: " + mime + "\r\n"
                + "Content-Length: " + body.length + "\r\n"
                + "Cache-Control: no-cache\r\n"
                + "Connection: close\r\n\r\n";
        out.write(head.getBytes(StandardCharsets.ISO_8859_1));
        out.write(body);
        out.flush();
        socket.close();
    }

    private static String reason(int code) {
        switch (code) {
            case 200: return "OK";
            case 400: return "Bad Request";
            case 404: return "Not Found";
            default: return "Error";
        }
    }

    private static String mimeOf(String path) {
        String p = path.toLowerCase(Locale.ROOT);
        if (p.endsWith(".html") || p.endsWith(".htm")) return "text/html; charset=utf-8";
        if (p.endsWith(".js") || p.endsWith(".mjs")) return "text/javascript; charset=utf-8";
        if (p.endsWith(".css")) return "text/css; charset=utf-8";
        if (p.endsWith(".json") || p.endsWith(".webmanifest")) return "application/json; charset=utf-8";
        if (p.endsWith(".svg")) return "image/svg+xml";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".jpg") || p.endsWith(".jpeg")) return "image/jpeg";
        if (p.endsWith(".webp")) return "image/webp";
        if (p.endsWith(".gif")) return "image/gif";
        if (p.endsWith(".ico")) return "image/x-icon";
        if (p.endsWith(".woff2")) return "font/woff2";
        if (p.endsWith(".woff")) return "font/woff";
        if (p.endsWith(".ttf")) return "font/ttf";
        if (p.endsWith(".otf")) return "font/otf";
        if (p.endsWith(".mp3")) return "audio/mpeg";
        return "application/octet-stream";
    }
}

import java.awt.*;
import java.awt.font.*;
import java.awt.geom.*;
import java.awt.image.BufferedImage;
import java.io.File;
import java.util.LinkedHashMap;
import java.util.Map;
import javax.imageio.ImageIO;

/**
 * Hafıza Arapça ikon üreticisi. Amiri fontundaki ع harfi ile marka ikonunu
 * tüm mipmap yoğunluklarında PNG olarak çizer.
 */
public class IconGen {
    static final Color TEAL_DARK = new Color(0x115E59);
    static final Color TEAL = new Color(0x0F766E);
    static final Color AMBER = new Color(0xF59E0B);

    public static void main(String[] args) throws Exception {
        File fontFile = new File(args[0]);
        File outRoot = new File(args[1]);
        Font arabic = Font.createFont(Font.TRUETYPE_FONT, fontFile);

        Map<String, Integer> sizes = new LinkedHashMap<>();
        sizes.put("mdpi", 48);
        sizes.put("hdpi", 72);
        sizes.put("xhdpi", 96);
        sizes.put("xxhdpi", 144);
        sizes.put("xxxhdpi", 192);

        for (Map.Entry<String, Integer> e : sizes.entrySet()) {
            int px = e.getValue();
            File dir = new File(outRoot, "mipmap-" + e.getKey());
            dir.mkdirs();
            ImageIO.write(renderIcon(arabic, px * 4), "png", new File(dir, "ic_launcher.png"));
            ImageIO.write(renderRound(arabic, px * 4), "png", new File(dir, "ic_launcher_round.png"));
        }
        new File(outRoot, "drawable").mkdirs();
        ImageIO.write(renderSplash(arabic, 768), "png", new File(outRoot, "drawable/splash.png"));
        System.out.println("ICONS OK");
    }

    static Graphics2D prepare(int size, boolean round) {
        BufferedImage img = new BufferedImage(size, size, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_FRACTIONALMETRICS, RenderingHints.VALUE_FRACTIONALMETRICS_ON);
        Shape clip = round
                ? new Ellipse2D.Float(size / 2f, size / 2f, size, size)
                : new Rectangle2D.Float(0, 0, size, size);
        g.setClip(clip);
        g.setPaint(new GradientPaint(0, 0, TEAL, size, size, TEAL_DARK));
        g.fill(clip);
        return g;
    }

    static void drawGlyph(Graphics2D g, Font base, String text, int size, float yShift) {
        // Amiri'de Arapça harfin taban çizgisi altında kalan ölçüler için
        // geniş bir em kutusu kullanıyoruz.
        Font f = base.deriveFont((float) (size * 0.78));
        g.setFont(f);
        FontRenderContext frc = g.getFontRenderContext();
        GlyphVector gv = f.createGlyphVector(frc, text);
        Rectangle2D b = gv.getVisualBounds();
        double x = (size - b.getWidth()) / 2.0 - b.getX();
        double y = (size - b.getHeight()) / 2.0 - b.getY() + yShift;
        g.setColor(Color.WHITE);
        g.fill(gv.getOutline((float) x, (float) y));
    }

    static void drawAccent(Graphics2D g, int size) {
        float w = size * 0.26f, h = size * 0.035f;
        float x = (size - w) / 2f, y = size * 0.74f;
        g.setColor(AMBER);
        g.fill(new RoundRectangle2D.Float(x, y, w, h, h, h));
    }

    static BufferedImage renderIcon(Font arabic, int size) {
        Graphics2D g = prepare(size, false);
        // yumuşak üst ışık
        g.setPaint(new RadialGradientPaint(new Point2D.Float(size * 0.3f, size * 0.15f),
                size * 0.85f, new float[]{0f, 1f},
                new Color[]{new Color(255, 255, 255, 46), new Color(255, 255, 255, 0)}));
        g.fillRect(0, 0, size, size);
        drawGlyph(g, arabic, "ع", size, 0f);
        drawAccent(g, size);
        g.dispose();
        BufferedImage out = new BufferedImage(size / 4, size / 4, BufferedImage.TYPE_INT_ARGB);
        Graphics2D o = out.createGraphics();
        o.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC);
        o.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
        o.drawImage(scaledSource(arabic, size, false), 0, 0, size / 4, size / 4, null);
        o.dispose();
        return out;
    }

    static BufferedImage scaledSource(Font arabic, int size, boolean round) {
        BufferedImage img = new BufferedImage(size, size, BufferedImage.TYPE_INT_ARGB);
        Graphics2D g = img.createGraphics();
        g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        g.setRenderingHint(RenderingHints.KEY_TEXT_ANTIALIASING, RenderingHints.VALUE_TEXT_ANTIALIAS_ON);
        Shape clip = round
                ? new Ellipse2D.Float(0, 0, size, size)
                : new Rectangle2D.Float(0, 0, size, size);
        g.setClip(clip);
        g.setPaint(new GradientPaint(0, 0, TEAL, size, size, TEAL_DARK));
        g.fill(clip);
        drawGlyph(g, arabic, "ع", size, 0f);
        drawAccent(g, size);
        g.dispose();
        return img;
    }

    static BufferedImage renderRound(Font arabic, int size) {
        BufferedImage src = scaledSource(arabic, size, true);
        BufferedImage out = new BufferedImage(size / 4, size / 4, BufferedImage.TYPE_INT_ARGB);
        Graphics2D o = out.createGraphics();
        o.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC);
        o.setRenderingHint(RenderingHints.KEY_RENDERING, RenderingHints.VALUE_RENDER_QUALITY);
        o.drawImage(src, 0, 0, size / 4, size / 4, null);
        o.dispose();
        return out;
    }

    static BufferedImage renderSplash(Font arabic, int size) {
        BufferedImage out = new BufferedImage(size, size, BufferedImage.TYPE_INT_ARGB);
        Graphics2D o = out.createGraphics();
        o.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
        o.setRenderingHint(RenderingHints.KEY_INTERPOLATION, RenderingHints.VALUE_INTERPOLATION_BICUBIC);
        int icon = (int) (size * 0.42);
        o.setColor(new Color(0x0F766E));
        o.fill(new RoundRectangle2D.Float((size - icon) / 2f, (size - icon) / 2f, icon, icon, icon * 0.24f, icon * 0.24f));
        o.setColor(Color.WHITE);
        o.setFont(arabic.deriveFont((float) (icon * 0.62)));
        FontMetrics fm = o.getFontMetrics();
        String t = "ع";
        int tw = fm.stringWidth(t);
        o.drawString(t, (size - tw) / 2, (size + fm.getAscent() - fm.getDescent()) / 2f - icon * 0.02f);
        o.dispose();
        return out;
    }
}

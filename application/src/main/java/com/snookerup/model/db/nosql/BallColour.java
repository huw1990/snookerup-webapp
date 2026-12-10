package com.snookerup.model.db.nosql;

import java.awt.*;

/**
 * Denotes a colour of a ball in the routine layout.
 *
 * @author Huwdunnit
 */
public enum BallColour {
    WHITE("#ffffff"),
    YELLOW("#fded5f"),
    GREEN("#086714"),
    BROWN("#6c411b"),
    BLUE("#1737de"),
    PINK("#f573ce"),
    BLACK("#000000"),
    RED("#f70f2b");

    /**
     * How much darker the border colour should be to the main colour (a value between 0 and 1, where 0.2 would be
     * 20% darker.
     */
    private static final double DARKNESS_AMOUNT = 0.4;

    private final String hexCode;

    BallColour(String hexCode) {
        this.hexCode = hexCode;
    }

    public String getHexCode() {
        return hexCode;
    }

    /**
     * Takes the colour of the ball and produces a border colour that is a darker shade of the ball colour, so the ball
     * stands out on the screen slightly longer.
     * @return The border colour for this ball
     */
    public String getBorderHexCode() {
        // Parse hex to java.awt.Color
        Color color = Color.decode(this.hexCode);

        // Scale down RGB channels
        int r = Math.max(0, (int) (color.getRed() * (1.0 - DARKNESS_AMOUNT)));
        int g = Math.max(0, (int) (color.getGreen() * (1.0 - DARKNESS_AMOUNT)));
        int b = Math.max(0, (int) (color.getBlue() * (1.0 - DARKNESS_AMOUNT)));

        // Convert back to hex string
        return String.format("#%02x%02x%02x", r, g, b);
    }
}

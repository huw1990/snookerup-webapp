package com.snookerup.model.db.nosql;

/**
 * Denotes the information about a ball in a routine layout.
 * @param w The position along the "width" axis, i.e. the length of the baulk line, normalised, where 0 is the yellow
 *          pocket corner and 1 is the green pocket corner of the image.
 * @param l The position along the "length" axis, i.e. the longest side of the table, from baulk end to black end,
 *          normalised, where 0 is the baulk end and 1 is the black end of the image.
 * @param colour The colour of the ball.
 */
public record BallWithPosition(double w, double l, BallColour colour) {

    /**
     * Get the X coordinate of this ball, in a portrait layout, given the provided X axis length.
     * <p>
     * In this layout, the top-left corner is the yellow pocket and the bottom-right corner is the black pocket on the
     * green side of the table.
     * @param xAxisSize The full length, in pixels, of the X axis. Used to translate the normalised value to the correct
     *                  pixel value
     * @return The normalised width value multiplied by the provided X axis size
     */
    public long getPortraitXCoordinateForSize(int xAxisSize) {
        return Math.round(this.w * xAxisSize);
    }

    /**
     * Get the Y coordinate of this ball, in a portrait layout, given the provided Y axis length.
     * <p>
     * In this layout, the top-left corner is the yellow pocket and the bottom-right corner is the black pocket on the
     * green side of the table.
     * @param yAxisSize The full length, in pixels, of the Y axis. Used to translate the normalised value to the correct
     *                  pixel value
     * @return The normalised length value multiplied by the provided Y axis size
     */
    public long getPortraitYCoordinateForSize(int yAxisSize) {
        return Math.round(this.l * yAxisSize);
    }

    /**
     * Get the X coordinate of this ball, in a landscape layout, given the provided X axis length.
     * <p>
     * In this layout, the top-left corner is the green pocket and the bottom-right corner is the black pocket on the
     * yellow side of the table.
     * @param xAxisSize The full length, in pixels, of the X axis. Used to translate the normalised value to the correct
     *                  pixel value
     * @return The normalised length value multiplied by the provided X axis size
     */
    public long getLandscapeXCoordinateForSize(int xAxisSize) {
        return Math.round(this.l * xAxisSize);
    }

    /**
     * Get the Y coordinate of this ball, in a landscape layout, given the provided Y axis length.
     * <p>
     * In this layout, the top-left corner is the green pocket and the bottom-right corner is the black pocket on the
     * yellow side of the table.
     * @param yAxisSize The full length, in pixels, of the Y axis. Used to translate the normalised value to the correct
     *                  pixel value
     * @return The normalised length value multiplied by the provided Y axis size, then subtracted from the provided Y
     * axis size.
     */
    public long getLandscapeYCoordinateForSize(int yAxisSize) {
        return yAxisSize - Math.round(this.w * yAxisSize);
    }
}

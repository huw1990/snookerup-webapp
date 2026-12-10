package com.snookerup.model.db.nosql;

import lombok.Data;

import java.util.List;

/**
 * Models a ball layout for a particular routine, with descriptions of each of the balls in the routine, and where they
 * are positioned.
 *
 * @author Huwdunnit
 */
@Data
public class BallLayout {

    List<BallWithPosition> balls;
}

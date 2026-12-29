db = db.getSiblingDB('snookerup');

db.routines.insertMany([
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c6d'),
        routineId: 'clearing-the-colours',
        title: 'Clearing the Colours',
        descriptionLines: [
            'Put all colours on their spots, then try to clear them in order, i.e. yellow, green, brown, blue, pink, black.'
        ],
        externalLinks: [
            {
                label: 'Stephen Hendry\'s Cue Tips - 4 Practice Routines To Improve Your Snooker Game Fast!',
                url: 'https://www.youtube.com/watch?v=DL-nE3GTgEM',
                type: 'youtube'
            },
            {
                label: 'Stephen Hendry\'s Cue Tips - Don\'t Make These Mistakes When Clearing the Colours',
                url: 'https://www.youtube.com/watch?v=lthLtUJawq0',
                type: 'youtube'
            },
            {
                label: 'Shaun Murphy Snooker - The Perfect Colour Clearance',
                url: 'https://www.youtube.com/watch?v=iEm3W3HsPf0',
                type: 'youtube'
            }
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                {w: 0.496550, l: 0.730372, colour: 'PINK'},
                {w: 0.496550, l: 0.878099, colour: 'BLACK'}
            ]
        },
        tags: [ 'match-situations', 'positional-play' ],
        variations: { loop: true, cushionLimit: true, stayOnOneSideOfTable: true }
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c6e'),
        routineId: 'eight-reds-with-blue-and-black',
        title: 'Eight Reds with Blue and Black',
        descriptionLines: [
            'Place eight reds in the top half of the table (between blue and black), all in the open, as indicated in the diagram.',
            'Make a break, using only the blue and black as colours (all others aren\'t even on the table).'
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                {w: 0.496550, l: 0.878099, colour: 'BLACK'},
                {w: 0.206250, l: 0.541247, colour: 'RED'},
                {w: 0.495000, l: 0.556225, colour: 'RED'},
                {w: 0.817500, l: 0.550201, colour: 'RED'},
                {w: 0.378750, l: 0.668675, colour: 'RED'},
                {w: 0.596250, l: 0.668675, colour: 'RED'},
                {w: 0.502500, l: 0.769076, colour: 'RED'},
                {w: 0.330000, l: 0.821285, colour: 'RED'},
                {w: 0.708750, l: 0.825301, colour: 'RED'}
            ]
        },
        tags: [ 'break-building', 'positional-play' ],
        variations: { loop: true, cushionLimit: true }
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c6f'),
        routineId: 'five-reds-within-triangle',
        title: 'Five Reds Within Triangle',
        descriptionLines: [
            'A more advanced break building and positional routine, the aim here is simple: pot five reds with five blacks, but there are some difficult restrictions and the setup is key.',
            'The reds should be arranged in a "V" or triangle, but with the middle reds in each line slightly further out, to give the shape a "bulge"',
            'Throughout the routine, each red should be potted with the white within (or near enough) the triangle formed by the reds, to make required position more difficult, and to reduce the distance the white will travel.'
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.496550, l: 0.878099, colour: 'BLACK'},
                {w: 0.496550, l: 0.730372, colour: 'RED'},
                {w: 0.393750, l: 0.757797, colour: 'RED'},
                {w: 0.603750, l: 0.757797, colour: 'RED'},
                {w: 0.326250, l: 0.805221, colour: 'RED'},
                {w: 0.682500, l: 0.805221, colour: 'RED'}
            ]
        },
        tags: [ 'break-building', 'positional-play' ],
        variations: {loop: true}
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c70'),
        routineId: 'straight-pots-along-blue-spot',
        title: 'Straight Pots Along Middle',
        descriptionLines: [
            'Practise long potting and good cueing by placing a number of balls in the line of the middle pockets and blue spot, then on each shot line the white up with your hand so the shot is dead straight, then try to pot as many as you can'
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.221900, l: 0.501033, colour: 'RED'},
                {w: 0.313450, l: 0.501033, colour: 'RED'},
                {w: 0.405000, l: 0.501033, colour: 'RED'},
                {w: 0.496550, l: 0.501033, colour: 'RED'},
                {w: 0.588100, l: 0.501033, colour: 'RED'},
                {w: 0.679650, l: 0.501033, colour: 'RED'},
                {w: 0.771200, l: 0.501033, colour: 'RED'}
            ]
        },
        otherBallLayouts: [
            {
                balls: [
                    {w: 0.313450, l: 0.501033, colour: 'RED'},
                    {w: 0.496550, l: 0.501033, colour: 'RED'},
                    {w: 0.679650, l: 0.501033, colour: 'RED'}
                ]
            }
        ],
        tags: [ 'straight-cueing', 'long-potting' ],
        scoreUnit: 'Pots',
        unit: 'balls',
        variations: {
            unitNumbers: { min: 3, max: 21 },
            ballStriking: [ 'Screw', 'Deep screw', 'Stun', 'Stun run through', 'Top' ]
        }
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c71'),
        routineId: 'the-line-up',
        title: 'The Line Up',
        descriptionLines: [
            'Arrange all reds in a line up the middle of the table, in line with the blue, pink, and black spots.',
            'Pot the balls in order (i.e. red, colour, red, and so on), trying to make as high a break as possible.',
            'Placement of the reds is up to you. Typically they are evenly spaced, including one or two above the blue, but advanced players often like to bunch the reds as much around the black as possible.'
        ],
        externalLinks: [
            {
                label: 'Stephen Hendry\'s Cue Tips - Stephen Hendry\'s Number 1 Routine To IMPROVE Cue Ball Control',
                url: 'https://www.youtube.com/watch?v=Zz6Afney-fo',
                type: 'youtube'
            },
            {
                label: 'Shaun Murphy Snooker - The Line Up',
                url: 'https://www.youtube.com/watch?v=3CKs5pmfss4',
                type: 'youtube'
            },
            {
                label: 'Barry Stark Snooker Coach - 35. Cue Ball Control - A popular practice routine',
                url: 'https://www.youtube.com/watch?v=_GXJi8o19bg',
                type: 'youtube'
            }
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                {w: 0.496550, l: 0.730372, colour: 'PINK'},
                {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                {w: 0.496550, l: 0.899202, colour: 'RED'},
                {w: 0.496550, l: 0.920305, colour: 'RED'},
                {w: 0.496550, l: 0.941408, colour: 'RED'},

                {w: 0.496550, l: 0.856996, colour: 'RED'},
                {w: 0.496550, l: 0.835893, colour: 'RED'},
                {w: 0.496550, l: 0.814790, colour: 'RED'},
                {w: 0.496550, l: 0.793687, colour: 'RED'},
                {w: 0.496550, l: 0.772584, colour: 'RED'},
                {w: 0.496550, l: 0.751481, colour: 'RED'},

                {w: 0.496550, l: 0.705751, colour: 'RED'},
                {w: 0.496550, l: 0.681130, colour: 'RED'},
                {w: 0.496550, l: 0.656509, colour: 'RED'},
                {w: 0.496550, l: 0.631888, colour: 'RED'},
                {w: 0.496550, l: 0.607267, colour: 'RED'},
                {w: 0.496550, l: 0.582646, colour: 'RED'}
            ]
        },
        otherBallLayouts: [
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.496550, l: 0.841167, colour: 'RED'},
                    {w: 0.496550, l: 0.804235, colour: 'RED'},
                    {w: 0.496550, l: 0.767303, colour: 'RED'}
                ]
            },
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.496550, l: 0.841167, colour: 'RED'},
                    {w: 0.496550, l: 0.804235, colour: 'RED'},
                    {w: 0.496550, l: 0.767303, colour: 'RED'},

                    {w: 0.496550, l: 0.693440, colour: 'RED'},
                    {w: 0.496550, l: 0.656508, colour: 'RED'},
                    {w: 0.496550, l: 0.619576, colour: 'RED'},
                    {w: 0.496550, l: 0.582644, colour: 'RED'},
                    {w: 0.496550, l: 0.545712, colour: 'RED'},
                    {w: 0.496550, l: 0.464101, colour: 'RED'}
                ]
            }
        ],
        tags: [ 'break-building', 'positional-play' ],
        variations: {
            cushionLimit: true,
            unitNumbers: { min: 3, max: 15 },
            potInOrder: true,
            stayOnOneSideOfTable: true
        }
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c72'),
        routineId: 'the-t-line-up',
        title: 'The T Line Up',
        descriptionLines: [
            'A variation on the traditional Line Up routine, the T Line Up is so called because rather than the reds being arranged in one line up the table, it instead resembles a "T" shape.',
            'Pot the balls in order (i.e. red, colour, red, and so on), trying to make as high a break as possible.',
            'The typical placement sees 5 reds in a line between pink and black, then five reds each in a line either side of the pink to the side cushion.',
            'Alternative placements of the reds include placing some below the black instead of on the "wings".'
        ],
        externalLinks: [
            {
                label: 'Shaun Murphy Snooker - The T',
                url: 'https://www.youtube.com/watch?v=vGclFsrcrlg',
                type: 'youtube'
            }
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                {w: 0.496550, l: 0.730372, colour: 'PINK'},
                {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                {w: 0.496550, l: 0.853478, colour: 'RED'},
                {w: 0.496550, l: 0.828857, colour: 'RED'},
                {w: 0.496550, l: 0.804236, colour: 'RED'},
                {w: 0.496550, l: 0.779615, colour: 'RED'},
                {w: 0.496550, l: 0.754994, colour: 'RED'},

                {w: 0.433114, l: 0.730372, colour: 'RED'},
                {w: 0.369678, l: 0.730372, colour: 'RED'},
                {w: 0.306242, l: 0.730372, colour: 'RED'},
                {w: 0.242806, l: 0.730372, colour: 'RED'},
                {w: 0.179370, l: 0.730372, colour: 'RED'},

                {w: 0.559986, l: 0.730372, colour: 'RED'},
                {w: 0.623422, l: 0.730372, colour: 'RED'},
                {w: 0.686858, l: 0.730372, colour: 'RED'},
                {w: 0.750294, l: 0.730372, colour: 'RED'},
                {w: 0.813730, l: 0.730372, colour: 'RED'}
            ]
        },
        otherBallLayouts: [
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.496550, l: 0.899202, colour: 'RED'},
                    {w: 0.496550, l: 0.920305, colour: 'RED'},
                    {w: 0.496550, l: 0.941408, colour: 'RED'},

                    {w: 0.496550, l: 0.856996, colour: 'RED'},
                    {w: 0.496550, l: 0.835893, colour: 'RED'},
                    {w: 0.496550, l: 0.814790, colour: 'RED'},
                    {w: 0.496550, l: 0.793687, colour: 'RED'},
                    {w: 0.496550, l: 0.772584, colour: 'RED'},
                    {w: 0.496550, l: 0.751481, colour: 'RED'},

                    {w: 0.407740, l: 0.730372, colour: 'RED'},
                    {w: 0.318930, l: 0.730372, colour: 'RED'},
                    {w: 0.230120, l: 0.730372, colour: 'RED'},

                    {w: 0.585360, l: 0.730372, colour: 'RED'},
                    {w: 0.674170, l: 0.730372, colour: 'RED'},
                    {w: 0.762980, l: 0.730372, colour: 'RED'}
                ]
            },
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.496550, l: 0.853478, colour: 'RED'},
                    {w: 0.496550, l: 0.828857, colour: 'RED'},
                    {w: 0.496550, l: 0.804236, colour: 'RED'},
                    {w: 0.496550, l: 0.779615, colour: 'RED'},

                    {w: 0.433114, l: 0.730372, colour: 'RED'},
                    {w: 0.369678, l: 0.730372, colour: 'RED'},
                    {w: 0.306242, l: 0.730372, colour: 'RED'},

                    {w: 0.559986, l: 0.730372, colour: 'RED'},
                    {w: 0.623422, l: 0.730372, colour: 'RED'},
                    {w: 0.686858, l: 0.730372, colour: 'RED'}
                ]
            }
        ],
        tags: [ 'break-building', 'positional-play' ],
        variations: {
            loop: true,
            cushionLimit: true,
            unitNumbers: { min: 3, max: 15 },
            potInOrder: true,
            stayOnOneSideOfTable: true
        }
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c73'),
        routineId: 'the-x-line-up',
        title: 'The X Line Up',
        descriptionLines: [
            'A variation on the traditional Line Up routine, the X Line Up is so called because rather than the reds being arranged in one line up the table, it instead resembles an "X" shape.',
            'Pot the balls in order (i.e. red, colour, red, and so on), trying to make as high a break as possible.',
            'Put the reds in lines between the pink and all middle/black pockets, close to the pink. If you use all 15 reds, this should be one line of three reds, and three lines of four reds, the line with the odd red is up to you.',
            'Alternative placements of the reds include placing some below the black instead of on the "wings".'
        ],
        externalLinks: [
            {
                label: 'Shaun Murphy Snooker - The X',
                url: 'https://www.youtube.com/watch?v=sQnm8A7mqac',
                type: 'youtube'
            }
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                {w: 0.496550, l: 0.730372, colour: 'PINK'},
                {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                {w: 0.459546, l: 0.749996, colour: 'RED'},
                {w: 0.422542, l: 0.769620, colour: 'RED'},
                {w: 0.385538, l: 0.789244, colour: 'RED'},
                {w: 0.348534, l: 0.808868, colour: 'RED'},

                {w: 0.533554, l: 0.749996, colour: 'RED'},
                {w: 0.570558, l: 0.769620, colour: 'RED'},
                {w: 0.607562, l: 0.789244, colour: 'RED'},
                {w: 0.644566, l: 0.808868, colour: 'RED'},

                {w: 0.459546, l: 0.710748, colour: 'RED'},
                {w: 0.422542, l: 0.691124, colour: 'RED'},
                {w: 0.385538, l: 0.671500, colour: 'RED'},
                {w: 0.348534, l: 0.651876, colour: 'RED'},

                {w: 0.533554, l: 0.710748, colour: 'RED'},
                {w: 0.570558, l: 0.691124, colour: 'RED'},
                {w: 0.607562, l: 0.671500, colour: 'RED'}
            ]
        },
        otherBallLayouts: [
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.459546, l: 0.749996, colour: 'RED'},
                    {w: 0.422542, l: 0.769620, colour: 'RED'},
                    {w: 0.385538, l: 0.789244, colour: 'RED'},

                    {w: 0.533554, l: 0.749996, colour: 'RED'},
                    {w: 0.570558, l: 0.769620, colour: 'RED'},
                    {w: 0.607562, l: 0.789244, colour: 'RED'},

                    {w: 0.459546, l: 0.710748, colour: 'RED'},
                    {w: 0.422542, l: 0.691124, colour: 'RED'},

                    {w: 0.533554, l: 0.710748, colour: 'RED'},
                    {w: 0.570558, l: 0.691124, colour: 'RED'}
                ]
            },
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.459546, l: 0.749996, colour: 'RED'},
                    {w: 0.422542, l: 0.769620, colour: 'RED'},
                    {w: 0.385538, l: 0.789244, colour: 'RED'},
                    {w: 0.348534, l: 0.808868, colour: 'RED'},

                    {w: 0.533554, l: 0.749996, colour: 'RED'},
                    {w: 0.570558, l: 0.769620, colour: 'RED'},
                    {w: 0.607562, l: 0.789244, colour: 'RED'},
                    {w: 0.644566, l: 0.808868, colour: 'RED'},

                    {w: 0.459546, l: 0.710748, colour: 'RED'},
                    {w: 0.422542, l: 0.691124, colour: 'RED'},
                    {w: 0.385538, l: 0.671500, colour: 'RED'},

                    {w: 0.533554, l: 0.710748, colour: 'RED'},
                    {w: 0.570558, l: 0.691124, colour: 'RED'},
                    {w: 0.607562, l: 0.671500, colour: 'RED'},

                    {w: 0.496550, l: 0.902720, colour: 'RED'}
                ]
            }
        ],
        tags: [ 'break-building', 'positional-play' ],
        variations: {
            loop: true,
            cushionLimit: true,
            unitNumbers: { min: 4, max: 15 },
            potInOrder: true
        }
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c74'),
        routineId: 'the-y-line-up',
        title: 'The Y Line Up',
        descriptionLines: [
            'A variation on the traditional Line Up routine, the Y Line Up is so called because rather than the reds being arranged in one line up the table, it instead resembles a "Y" shape.',
            'Pot the balls in order (i.e. red, colour, red, and so on), trying to make as high a break as possible.',
            'The typical placement sees 5 reds in a line between pink and black, then five reds each in a line either side of the pink to the middle pocket.',
            'Alternative placements of the reds include placing some below the black instead of on the "wings".',
            'This is similar to the T Line Up, but slightly more difficult in that the pink is typically out of commission, so you need to focus more on blacks.'
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                {w: 0.496550, l: 0.730372, colour: 'PINK'},
                {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                {w: 0.496550, l: 0.853478, colour: 'RED'},
                {w: 0.496550, l: 0.828857, colour: 'RED'},
                {w: 0.496550, l: 0.804236, colour: 'RED'},
                {w: 0.496550, l: 0.779615, colour: 'RED'},
                {w: 0.496550, l: 0.754994, colour: 'RED'},

                {w: 0.459546, l: 0.710748, colour: 'RED'},
                {w: 0.422542, l: 0.691124, colour: 'RED'},
                {w: 0.385538, l: 0.671500, colour: 'RED'},
                {w: 0.348534, l: 0.651876, colour: 'RED'},
                {w: 0.311530, l: 0.632252, colour: 'RED'},

                {w: 0.533554, l: 0.710748, colour: 'RED'},
                {w: 0.570558, l: 0.691124, colour: 'RED'},
                {w: 0.607562, l: 0.671500, colour: 'RED'},
                {w: 0.644566, l: 0.651876, colour: 'RED'},
                {w: 0.681570, l: 0.632252, colour: 'RED'}
            ]
        },
        otherBallLayouts: [
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.496550, l: 0.899202, colour: 'RED'},
                    {w: 0.496550, l: 0.920305, colour: 'RED'},
                    {w: 0.496550, l: 0.941408, colour: 'RED'},

                    {w: 0.496550, l: 0.856996, colour: 'RED'},
                    {w: 0.496550, l: 0.835893, colour: 'RED'},
                    {w: 0.496550, l: 0.814790, colour: 'RED'},
                    {w: 0.496550, l: 0.793687, colour: 'RED'},
                    {w: 0.496550, l: 0.772584, colour: 'RED'},
                    {w: 0.496550, l: 0.751481, colour: 'RED'},

                    {w: 0.459546, l: 0.710748, colour: 'RED'},
                    {w: 0.422542, l: 0.691124, colour: 'RED'},
                    {w: 0.385538, l: 0.671500, colour: 'RED'},

                    {w: 0.533554, l: 0.710748, colour: 'RED'},
                    {w: 0.570558, l: 0.691124, colour: 'RED'},
                    {w: 0.607562, l: 0.671500, colour: 'RED'}
                ]
            },
            {
                balls: [
                    {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                    {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                    {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                    {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                    {w: 0.496550, l: 0.730372, colour: 'PINK'},
                    {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                    {w: 0.496550, l: 0.856996, colour: 'RED'},
                    {w: 0.496550, l: 0.835893, colour: 'RED'},
                    {w: 0.496550, l: 0.814790, colour: 'RED'},
                    {w: 0.496550, l: 0.793687, colour: 'RED'},
                    {w: 0.496550, l: 0.772584, colour: 'RED'},
                    {w: 0.496550, l: 0.751481, colour: 'RED'},

                    {w: 0.459546, l: 0.710748, colour: 'RED'},
                    {w: 0.422542, l: 0.691124, colour: 'RED'},

                    {w: 0.533554, l: 0.710748, colour: 'RED'},
                    {w: 0.570558, l: 0.691124, colour: 'RED'}
                ]
            }
        ],
        tags: [ 'break-building', 'positional-play' ],
        variations: {
            loop: true,
            cushionLimit: true,
            unitNumbers: { min: 3, max: 15 },
            potInOrder: true
        }
    },
    {
        _id: ObjectId('6a2bd369ff3dd11ea4905c75'),
        routineId: 'three-distant-reds-and-colours',
        title: 'Three Distant Reds and Colours',
        descriptionLines: [
            'This routine practises a common scenario seen in frames. It\'s been nip and tuck, then all of a sudden you get an opportunity where, with a few reds remaining, they\'re all pottable, but far apart on the table.',
            'For the setup of this routine, place one red directly between pink and black, another directly between blue and pink, and one more directly between brown and blue. Start by placing the white wherever you want, then pot all three reds with colours and clear the table.',
            'The key to this routine is picking the best route through the table, then achieving good judgement of pace to get good position each time.'
        ],
        defaultBallsLayout: {
            balls: [
                {w: 0.352390, l: 0.228306, colour: 'YELLOW'},
                {w: 0.636767, l: 0.228306, colour: 'GREEN'},
                {w: 0.496550, l: 0.228306, colour: 'BROWN'},
                {w: 0.496550, l: 0.501033, colour: 'BLUE'},
                {w: 0.496550, l: 0.730372, colour: 'PINK'},
                {w: 0.496550, l: 0.878099, colour: 'BLACK'},

                {w: 0.496550, l: 0.406250, colour: 'RED'},
                {w: 0.496550, l: 0.620000, colour: 'RED'},
                {w: 0.496550, l: 0.807500, colour: 'RED'}
            ]
        },
        tags: [ 'break-building', 'positional-play', 'match-situations' ],
        variations: {}
    }
]);
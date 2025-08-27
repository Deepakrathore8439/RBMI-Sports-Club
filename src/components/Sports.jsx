
import React, { useState } from 'react';
import styled from 'styled-components';

const SportsRulesContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Header = styled.header`
  text-align: center;
  padding: 3rem 0;
  background: linear-gradient(135deg, #0d3b66 0%, #1a659e 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 3rem;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  margin-bottom: 1rem;
  font-weight: 700;
`;

const SearchBar = styled.div`
  max-width: 600px;
  margin: 2rem auto;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1.5rem;
  border-radius: 30px;
  border: 1px solid #ddd;
  font-size: 1.1rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  
  &:focus {
    outline: none;
    border-color: #1a659e;
    box-shadow: 0 0 0 3px rgba(26, 101, 158, 0.2);
  }
`;

const CategoryFilter = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin: 2rem 0;
`;

const CategoryButton = styled.button`
  background: ${({ active }) => active ? '#0d3b66' : '#f0f4f8'};
  color: ${({ active }) => active ? 'white' : '#0d3b66'};
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 30px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
  
  &:hover {
    background: ${({ active }) => active ? '#0d3b66' : '#d9e4f1'};
  }
`;

const SportsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`;

const SportCard = styled.div`
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 1px solid #eaeaea;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
  }
`;

const SportHeader = styled.div`
  background: #f8f9fa;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const SportIcon = styled.div`
  font-size: 2.5rem;
  margin-right: 1.2rem;
`;

const SportName = styled.h2`
  color: #0d3b66;
  margin: 0;
  font-size: 1.5rem;
`;

const RulesContainer = styled.div`
  padding: ${({ isOpen }) => isOpen ? '1.5rem' : '0'};
  max-height: ${({ isOpen }) => isOpen ? '1000px' : '0'};
  overflow: hidden;
  transition: all 0.4s ease;
  border-top: ${({ isOpen }) => isOpen ? '1px solid #eaeaea' : 'none'};
`;

const RuleList = styled.ul`
  padding-left: 1.5rem;
  margin: 1rem 0;
`;

const RuleItem = styled.li`
  margin-bottom: 0.8rem;
  line-height: 1.6;
`;

const NoResults = styled.div`
  text-align: center;
  grid-column: 1 / -1;
  padding: 3rem;
  color: #718096;
  font-size: 1.2rem;
`;

const SportsRules = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedSport, setExpandedSport] = useState(null);
  
  const categories = ['All', 'Team Sports', 'Racquet Sports', 'Combat Sports', 
                     'Water Sports', 'Winter Sports', 'Individual Sports', 
                     'Extreme Sports', 'Target Sports', 'Motor Sports'];
  
  const sportsData = [
    // Team Sports
    {
      id: 1,
      name: "Football",
      icon: "⚽",
      category: "Team Sports",
      rules: [
        "Two teams of 11 players each",
        "Match duration: 90 minutes (two 45-minute halves)",
        "Ball must be kicked or headed; only goalkeepers can use hands",
        "Offside rule applies when attacking",
        "Fouls result in free kicks or penalty kicks",
        "Yellow card for caution, red card for dismissal"
      ]
    },
    {
      id: 2,
      name: "Basketball",
      icon: "🏀",
      category: "Team Sports",
      rules: [
        "Two teams of 5 players each",
        "Game divided into four 12-minute quarters (NBA)",
        "Score by shooting ball through opponent's hoop",
        "Dribbling required when moving with the ball",
        "No physical contact (fouls called for contact)",
        "24-second shot clock per possession"
      ]
    },
    {
      id: 4,
      name: "Volleyball",
      icon: "🏐",
      category: "Team Sports",
      rules: [
        "Two teams of 6 players each",
        "Best of 5 sets (25 points per set, win by 2)",
        "Maximum of 3 touches per side before returning",
        "No player may hit the ball twice consecutively",
        "Ball must pass over net within antennas",
        "Serve must clear net without touching"
      ]
    },
    {
      id: 5,
      name: "Cricket",
      icon: "🏏",
      category: "Team Sports",
      rules: [
        "Two teams of 11 players each",
        "Overs: 6 legal deliveries per over",
        "Runs scored by hitting ball and running between wickets",
        "Batsmen can be out via catch, bowled, lbw, run out, etc.",
        "Test matches (5 days), ODIs (50 overs), T20 (20 overs)",
        "Powerplay restrictions in limited-overs formats"
      ]
    },
    {
      id: 11,
      name: "Rugby",
      icon: "🏉",
      category: "Team Sports",
      rules: [
        "Two teams of 15 players (Union) or 13 players (League)",
        "Score via try (5 points), conversion (2), penalty (3), drop goal (3)",
        "Forward passing not allowed",
        "Tackles must be below shoulders",
        "Rucks and mauls form after tackles",
        "Scrums restart play after minor infringements"
      ]
    },
    {
      id: 13,
      name: "Baseball",
      icon: "⚾",
      category: "Team Sports",
      rules: [
        "Two teams of 9 players each",
        "Game consists of 9 innings (each team bats and fields per inning)",
        "Pitcher throws ball to batter who attempts to hit it",
        "Runs scored by circling bases after hitting ball",
        "Three strikes = out, four balls = walk",
        "Three outs end half-inning"
      ]
    },
    {
      id: 23,
      name: "Ice Hockey",
      icon: "🏒",
      category: "Team Sports",
      rules: [
        "Two teams of 6 players (5 skaters + 1 goalie)",
        "Three 20-minute periods with 15-minute intermissions",
        "Puck must be shot into opponent's net to score",
        "No high-sticking, tripping, or checking from behind",
        "Minor penalties result in 2-minute power plays",
        "Overtime: 5-minute sudden death, then shootout"
      ]
    },
    {
      id: 24,
      name: "Handball",
      icon: "🤾",
      category: "Team Sports",
      rules: [
        "Two teams of 7 players (6 court + 1 goalkeeper)",
        "Game duration: 2 × 30 minutes",
        "Score by throwing ball into opponent's goal",
        "Players can take 3 steps with ball, then must dribble or pass",
        "No kicking ball (except goalkeepers)",
        "Defenders must be 3m away during free throws"
      ]
    },

    // Racquet Sports
    {
      id: 3,
      name: "Tennis",
      icon: "🎾",
      category: "Racquet Sports",
      rules: [
        "Singles (1v1) or doubles (2v2)",
        "Points: 15, 30, 40, game",
        "Must win by 2 points at deuce (40-40)",
        "Serve must land in diagonal service box",
        "Ball must land within boundaries",
        "Best of 3 or 5 sets (6 games to win a set)"
      ]
    },
    {
      id: 10,
      name: "Badminton",
      icon: "🏸",
      category: "Racquet Sports",
      rules: [
        "Singles or doubles on 44ft x 17ft court",
        "Best of three games to 21 points",
        "Must win by 2 points after 20-20 (cap at 30)",
        "Serve must be underhand and below waist",
        "Shuttle must land within designated lines",
        "No touching the net with racket or body"
      ]
    },
    {
      id: 12,
      name: "Table Tennis",
      icon: "🏓",
      category: "Racquet Sports",
      rules: [
        "Games to 11 points, best of 5 or 7 games",
        "Serve alternates every 2 points",
        "Serve must bounce on server's side first",
        "Ball must be tossed 6+ inches on serve",
        "No volleys - ball must bounce first",
        "Edge balls are in, side balls are out"
      ]
    },
    {
      id: 25,
      name: "Squash",
      icon: "🎯",
      category: "Racquet Sports",
      rules: [
        "Played in four-walled court with small rubber ball",
        "Points scored only by server (PAR scoring)",
        "Ball must hit front wall above tin and below outline",
        "Players alternate hitting ball after one bounce",
        "Interference results in let or stroke",
        "Matches best of 3 or 5 games (11 points per game)"
      ]
    },

    // Combat Sports
    {
      id: 7,
      name: "Boxing",
      icon: "🥊",
      category: "Combat Sports",
      rules: [
        "Matches consist of 3-minute rounds with 1-minute rest",
        "Only punches with gloved fists allowed",
        "No hitting below the belt, back of head, or kidneys",
        "Knockdown: 10-second count to resume",
        "Scoring: 10-point must system per round",
        "Three knockdown rule in some jurisdictions"
      ]
    },
    {
      id: 15,
      name: "Fencing",
      icon: "🤺",
      category: "Combat Sports",
      rules: [
        "Three weapons: Foil, Épée, Sabre (different target areas)",
        "Matches consist of three 3-minute periods",
        "Electronic scoring system detects touches",
        "Priority rules (right-of-way) in foil and sabre",
        "Épée allows simultaneous touches",
        "First to 15 points wins (or highest score when time expires)"
      ]
    },
    {
      id: 26,
      name: "Taekwondo",
      icon: "🥋",
      category: "Combat Sports",
      rules: [
        "Scoring areas: Torso (1 pt), head (3 pts), spinning kicks (4-5 pts)",
        "Matches: Three 2-minute rounds",
        "Penalties for grabbing, pushing, or stepping out",
        "Knockdown: 10-count by referee",
        "Electronic body protectors detect valid hits",
        "Wins by knockout, points, or disqualification"
      ]
    },
    {
      id: 27,
      name: "Judo",
      icon: "🥋",
      category: "Combat Sports",
      rules: [
        "Matches: 4 minutes (men), 4 minutes (women)",
        "Ippon (full point) ends match immediately",
        "Waza-ari (half point) awarded for near-ippon throws",
        "No strikes or joint locks (except elbow)",
        "Penalties (shido) for passivity or illegal techniques",
        "Golden score overtime if tie at regulation end"
      ]
    },

    // Water Sports
    {
      id: 6,
      name: "Swimming",
      icon: "🏊",
      category: "Water Sports",
      rules: [
        "Four competitive strokes: Freestyle, Backstroke, Breaststroke, Butterfly",
        "Starts: Dive start for freestyle, backstroke begins in water",
        "Turns: Must touch wall with both hands in breaststroke and butterfly",
        "No pulling on lane ropes",
        "False starts lead to disqualification",
        "Medley order: Butterfly, Backstroke, Breaststroke, Freestyle"
      ]
    },
    {
      id: 16,
      name: "Surfing",
      icon: "🏄",
      category: "Water Sports",
      rules: [
        "Riders judged on wave selection, maneuvers, difficulty, and style",
        "Heat duration: 20-35 minutes (depending on conditions)",
        "Scoring: Two highest-scoring waves (0-10 points each)",
        "Priority system determines who has right-of-way on wave",
        "Interference penalties for dropping in on another surfer's wave",
        "Equipment must meet dimension requirements"
      ]
    },
    {
      id: 28,
      name: "Rowing",
      icon: "🚣",
      category: "Water Sports",
      rules: [
        "Races over 2000m course (Olympic distance)",
        "Boats classified by crew size and oar type (sweep/scull)",
        "False start: Two warnings then disqualification",
        "Lane violations result in disqualification",
        "Coxswain weight minimums enforced",
        "Heats and finals with progression system"
      ]
    },
    {
      id: 29,
      name: "Water Polo",
      icon: "🤽",
      category: "Water Sports",
      rules: [
        "Two teams of 7 players (6 field + 1 goalkeeper)",
        "Four 8-minute quarters",
        "Ball advanced by swimming or passing (no two-hand touch)",
        "Shot clock: 30 seconds per possession",
        "Major fouls result in 20-second exclusion",
        "No touching bottom of pool during play"
      ]
    },

    // Winter Sports
    {
      id: 8,
      name: "Skiing",
      icon: "⛷️",
      category: "Winter Sports",
      rules: [
        "Alpine events: Downhill, Slalom, Giant Slalom, Super-G",
        "Nordic events: Cross-country, Ski jumping, Nordic combined",
        "Gates must be passed correctly (different colors for direction)",
        "Missed gate leads to disqualification",
        "Start order based on rankings (fastest last)",
        "Equipment regulations: Ski length, boot height, etc."
      ]
    },
    {
      id: 14,
      name: "Snowboarding",
      icon: "🏂",
      category: "Winter Sports",
      rules: [
        "Events: Halfpipe, Slopestyle, Big Air, Snowboard Cross",
        "Halfpipe: Judged on amplitude, difficulty, execution",
        "Slopestyle: Course with rails and jumps, best run counts",
        "Snowboard Cross: 4-6 riders race down course",
        "Safety gear mandatory (helmets, back protectors)",
        "Time limits for runs in judged events"
      ]
    },
    {
      id: 30,
      name: "Curling",
      icon: "🥌",
      category: "Winter Sports",
      rules: [
        "Two teams of 4 players take turns sliding stones",
        "Each team throws 8 stones per end (round)",
        "Scoring: Closest stones to button score points",
        "Sweeping permitted to control stone speed/direction",
        "10 ends per game (8 in some competitions)",
        "Hammer (last stone advantage) alternates ends"
      ]
    },

    // Individual Sports
    {
      id: 9,
      name: "Golf",
      icon: "⛳",
      category: "Individual Sports",
      rules: [
        "Play ball as it lies, course as you find it",
        "18 holes, lowest score wins",
        "Stroke play: Count all strokes",
        "Match play: Hole-by-hole competition",
        "Tee shot must be between and behind markers",
        "Penalties: Stroke and distance for lost ball, 2 strokes for hazards"
      ]
    },
    {
      id: 17,
      name: "Athletics",
      icon: "🏃",
      category: "Individual Sports",
      rules: [
        "Track events: Starts from blocks, no false starts (immediate DQ)",
        "Field events: Multiple attempts, best score wins",
        "Running events: Must stay in lane (sprints), no obstruction",
        "Relays: Baton must be passed within exchange zone",
        "Marathon: Hydration stations every 5km, no outside assistance",
        "Throwing events: Must throw from circle, implement must land in sector"
      ]
    },
    {
      id: 18,
      name: "Weightlifting",
      icon: "🏋️",
      category: "Individual Sports",
      rules: [
        "Two lifts: Snatch and Clean & Jerk",
        "Three attempts per lift, best successful lift counts",
        "Lift must be completed with locked elbows and under control",
        "Down signal from referee before dropping barbell",
        "Weight classes determine competition categories",
        "Total of best snatch and best clean & jerk determines winner"
      ]
    },
    {
      id: 19,
      name: "Archery",
      icon: "🏹",
      category: "Individual Sports",
      rules: [
        "Target distance: 70m for Olympic recurve",
        "Target diameter: 122cm with 10 concentric rings",
        "Scoring: 10 (inner ring) to 1 (outer ring)",
        "Ends of 3 or 6 arrows, time limit per end",
        "Equipment regulations: Draw weight limits, sight restrictions",
        "Shooting line: Archers must keep one foot on each side"
      ]
    },
    {
      id: 20,
      name: "Gymnastics",
      icon: "🤸",
      category: "Individual Sports",
      rules: [
        "Apparatus: Floor, vault, uneven bars, balance beam (women)",
        "Apparatus: Floor, pommel horse, rings, vault, parallel bars, horizontal bar (men)",
        "Routines scored on difficulty and execution",
        "Deductions for falls, steps on landings, and form breaks",
        "Time limits for floor exercises",
        "Safety mats must be used during dismounts"
      ]
    },

    // Extreme Sports
    {
      id: 21,
      name: "BMX Racing",
      icon: "🚴",
      category: "Extreme Sports",
      rules: [
        "Races consist of 8 riders on 350-400m tracks",
        "Track features include jumps, banked corners, and rhythm sections",
        "First rider to cross finish line wins",
        "No intentional contact or blocking",
        "Helmets and protective gear mandatory",
        "Start gate drops to begin race"
      ]
    },
    {
      id: 22,
      name: "Rock Climbing",
      icon: "🧗",
      category: "Extreme Sports",
      rules: [
        "Three disciplines: Speed, Bouldering, Lead",
        "Speed: Timed ascent on standardized route",
        "Bouldering: Unroped climbing on short routes with crash pads",
        "Lead: Roped climbing attempting highest point",
        "Safety checks mandatory before climbing",
        "No previewing routes in competition settings"
      ]
    },
    {
      id: 31,
      name: "Skateboarding",
      icon: "🛹",
      category: "Extreme Sports",
      rules: [
        "Street League: Obstacle course, best trick wins",
        "Park: Bowl riding with flow and tricks",
        "Runs: 45-60 seconds per run, multiple attempts",
        "Scored on difficulty, originality, execution, and consistency",
        "Safety gear required in competitions (helmets, pads)",
        "Trick variations increase scoring potential"
      ]
    },
    {
      id: 32,
      name: "Mountain Biking",
      icon: "🚵",
      category: "Extreme Sports",
      rules: [
        "Cross-country: Mass start, multiple laps",
        "Downhill: Individual timed runs on technical courses",
        "Mandatory safety equipment: Full-face helmet, body armor",
        "No outside assistance except at feed zones",
        "Mechanical issues must be fixed by rider",
        "Course cutting results in disqualification"
      ]
    },

    // Target Sports
    {
      id: 33,
      name: "Darts",
      icon: "🎯",
      category: "Target Sports",
      rules: [
        "Standard game: 501, start from 501, end on double",
        "Throwing distance: 7ft 9.25in (2.37m)",
        "Board height: 5ft 8in (1.73m) from floor to bullseye",
        "Each player throws 3 darts per turn",
        "Scoring: Outer ring (single), inner ring (triple), bullseye (50/25)",
        "Bust rule: Score exceeds remaining points or doesn't end on double"
      ]
    },
    {
      id: 34,
      name: "Shooting",
      icon: "🔫",
      category: "Target Sports",
      rules: [
        "Events: Pistol, rifle, shotgun (trap/skeet)",
        "Stance regulations vary by event",
        "Time limits per series of shots",
        "Equipment checks for compliance",
        "Scoring: Points based on proximity to center",
        "Safety protocols: Muzzles always downrange, actions open when not shooting"
      ]
    },

    // Motor Sports
    {
      id: 35,
      name: "Formula 1",
      icon: "🏎️",
      category: "Motor Sports",
      rules: [
        "Cars must meet strict technical regulations",
        "Race distance: Approximately 305km (190 miles)",
        "Grid positions determined by qualifying",
        "Pit stop strategy crucial for tire changes",
        "Flags: Yellow (caution), Red (stop race), Blue (lap car)",
        "Points: 25-18-15-12-10-8-6-4-2-1 for top 10 finishers"
      ]
    },
    {
      id: 36,
      name: "MotoGP",
      icon: "🏍️",
      category: "Motor Sports",
      rules: [
        "Three classes: MotoGP, Moto2, Moto3",
        "Race distance: 100-130km depending on circuit",
        "Grid based on qualifying times",
        "Riders must use control tires (specified manufacturer)",
        "Penalties: Ride-through, time penalties, grid drops",
        "Points system same as Formula 1"
      ]
    }
  ];

  const toggleSport = (id) => {
    setExpandedSport(expandedSport === id ? null : id);
  };

  const filteredSports = sportsData.filter(sport => {
    const matchesSearch = sport.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          sport.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || sport.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <SportsRulesContainer>
      <Header>
        <Title>Sports Rules & Regulations</Title>
        <p>Comprehensive guide to official rules of 36 sports</p>
      </Header>

      <SearchBar>
        <SearchInput 
          type="text"
          placeholder="Search sports or categories..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </SearchBar>

      <CategoryFilter>
        {categories.map(category => (
          <CategoryButton
            key={category}
            active={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </CategoryButton>
        ))}
      </CategoryFilter>

      <SportsGrid>
        {filteredSports.length > 0 ? (
          filteredSports.map(sport => (
            <SportCard key={sport.id}>
              <SportHeader onClick={() => toggleSport(sport.id)}>
                <SportIcon>{sport.icon}</SportIcon>
                <SportName>{sport.name}</SportName>
              </SportHeader>
              <RulesContainer isOpen={expandedSport === sport.id}>
                <p><strong>Category:</strong> {sport.category}</p>
                <h4>Key Rules:</h4>
                <RuleList>
                  {sport.rules.map((rule, index) => (
                    <RuleItem key={index}>{rule}</RuleItem>
                  ))}
                </RuleList>
              </RulesContainer>
            </SportCard>
          ))
        ) : (
          <NoResults>
            <h3>No sports found</h3>
            <p>Try adjusting your search or category filter</p>
          </NoResults>
        )}
      </SportsGrid>
    </SportsRulesContainer>
  );
};

export default SportsRules;
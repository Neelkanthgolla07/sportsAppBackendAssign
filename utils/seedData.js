const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Sport = require('../models/Sport');
const Tour = require('../models/Tour');
const Match = require('../models/Match');

dotenv.config();

/**
 * Seed the database with sample data
 */
const seedDatabase = async () => {
  try {
    // Check if data already exists
    const sportCount = await Sport.countDocuments();
    const tourCount = await Tour.countDocuments();
    const matchCount = await Match.countDocuments();
    
    console.log(`Current counts - Sports: ${sportCount}, Tours: ${tourCount}, Matches: ${matchCount}`);
    
    if (sportCount > 0 && tourCount > 0 && matchCount > 0) {
      console.log('Database already fully seeded');
      return;
    }
    
    // Clear existing data if incomplete
    if (sportCount > 0 || tourCount > 0 || matchCount > 0) {
      console.log('Clearing incomplete data...');
      await Match.deleteMany({});
      await Tour.deleteMany({});
      await Sport.deleteMany({});
    }

    // Create Sports
    const cricket = await Sport.create({
      name: 'Cricket',
      description: 'A bat-and-ball game played between two teams'
    });

    const football = await Sport.create({
      name: 'Football',
      description: 'A team sport played with a spherical ball'
    });

    // Create Tours
    const ipl = await Tour.create({
      name: 'IPL 2024',
      sportId: cricket._id,
      startDate: new Date('2024-03-22'),
      endDate: new Date('2024-05-26'),
      description: 'Indian Premier League 2024 season'
    });

    const worldCup = await Tour.create({
      name: 'T20 World Cup 2024',
      sportId: cricket._id,
      startDate: new Date('2024-06-01'),
      endDate: new Date('2024-06-29'),
      description: 'ICC T20 World Cup 2024'
    });

    const premierLeague = await Tour.create({
      name: 'Premier League 2024',
      sportId: football._id,
      startDate: new Date('2024-08-17'),
      endDate: new Date('2025-05-25'),
      description: 'English Premier League 2024-25 season'
    });

    // Create Matches
    const matches = [
      {
        tourId: ipl._id,
        team1: 'Mumbai Indians',
        team2: 'Chennai Super Kings',
        startTime: new Date('2024-03-22T14:30:00Z'),
        format: 'T20',
        venue: 'Wankhede Stadium, Mumbai',
        status: 'completed',
        result: 'Mumbai Indians won by 7 wickets'
      },
      {
        tourId: ipl._id,
        team1: 'Royal Challengers Bangalore',
        team2: 'Kolkata Knight Riders',
        startTime: new Date('2024-03-23T14:30:00Z'),
        format: 'T20',
        venue: 'M. Chinnaswamy Stadium, Bangalore',
        status: 'completed',
        result: 'RCB won by 5 runs'
      },
      {
        tourId: worldCup._id,
        team1: 'India',
        team2: 'Pakistan',
        startTime: new Date('2024-06-09T14:30:00Z'),
        format: 'T20',
        venue: 'Nassau County International Cricket Stadium',
        status: 'completed',
        result: 'India won by 6 runs'
      },
      {
        tourId: premierLeague._id,
        team1: 'Manchester City',
        team2: 'Arsenal',
        startTime: new Date('2024-08-18T16:30:00Z'),
        format: 'League',
        venue: 'Etihad Stadium',
        status: 'completed',
        result: 'Manchester City 2-1 Arsenal'
      }
    ];

    console.log('Creating matches...');
    const createdMatches = await Match.insertMany(matches);
    console.log(`Created ${createdMatches.length} matches`);

    console.log('Database seeded successfully!');
    console.log('Sample data:');
    console.log('Sports:', await Sport.find().select('name'));
    console.log('Tours:', await Tour.find().select('name sportId'));
    console.log('Matches:', await Match.find().select('team1 team2 tourId format'));

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

// Run seeding if this file is executed directly
const runSeeding = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Connected to MongoDB');
    await seedDatabase();
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error running seeding:', error);
    process.exit(1);
  }
};

// Check if this file is being run directly
if (require.main === module) {
  runSeeding();
}

module.exports = { seedDatabase };

# Sports Application API

A Node.js backend service for a Sports Application with three main entities: Sport, Tour, and Match. Built with Express.js and MongoDB.

## Features

- **Performance Optimized**: Efficient database queries with proper indexing
- **RESTful API Design**: Following REST best practices
- **News Management**: Create and retrieve news for matches, tours, and sports
- **Error Handling**: Comprehensive error handling and validation
- **Database Seeding**: Automatic sample data population

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Environment**: dotenv for configuration

## Installation

1. Clone the repository
```bash
git clone <repository-url>
cd sports-app
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env` file in the root directory:
```env
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/sports-app?retryWrites=true&w=majority&appName=Cluster0
PORT=3000
NODE_ENV=development
```

4. Start the application
```bash
npm start
```

The server will start at `http://localhost:3000`

## API Endpoints

### Tour Endpoints

#### Get Matches by Tour Name
- **GET** `/tour/matches/:tourName`
- **Description**: Returns all matches for a specific tour name
- **Example**: `GET /tour/matches/IPL%202024`

**Response:**
```json
{
  "success": true,
  "data": {
    "tour": {
      "id": "tour_id",
      "name": "IPL 2024",
      "description": "Indian Premier League 2024 season"
    },
    "matches": [
      {
        "id": "match_id",
        "team1": "Mumbai Indians",
        "team2": "Chennai Super Kings",
        "startTime": "2024-03-22T14:30:00.000Z",
        "format": "T20",
        "venue": "Wankhede Stadium, Mumbai",
        "status": "completed",
        "result": "Mumbai Indians won by 7 wickets"
      }
    ]
  },
  "count": 1
}
```

### Match Endpoints

#### Get Match Details
- **GET** `/sport/:sportName/tour/:tourName/match/:matchId`
- **Description**: Returns detailed match information for a specific sport, tour, and match
- **Example**: `GET /sport/Cricket/tour/IPL%202024/match/match_id`

**Response:**
```json
{
  "success": true,
  "data": {
    "match": {
      "id": "match_id",
      "team1": "Mumbai Indians",
      "team2": "Chennai Super Kings",
      "startTime": "2024-03-22T14:30:00.000Z",
      "format": "T20",
      "venue": "Wankhede Stadium, Mumbai",
      "status": "completed",
      "result": "Mumbai Indians won by 7 wickets"
    },
    "tour": {
      "name": "IPL 2024",
      "description": "Indian Premier League 2024 season"
    },
    "sport": {
      "name": "Cricket",
      "description": "A bat-and-ball game played between two teams"
    }
  }
}
```

### News Endpoints

#### Create News
- **POST** `/news`
- **Description**: Create news for a match or tour

**Request Body:**
```json
{
  "title": "Exciting Match Between MI and CSK",
  "description": "Mumbai Indians defeated Chennai Super Kings in a thrilling encounter...",
  "matchId": "match_id" // Optional: for match-specific news
  // OR
  "tourId": "tour_id" // Optional: for tour-specific news
}
```

#### Get News by Match
- **GET** `/news/match/:matchId`
- **Description**: Fetch all news related to a specific match

#### Get News by Tour
- **GET** `/news/tour/:tourId`
- **Description**: Fetch all news related to a specific tour

#### Get News by Sport
- **GET** `/news/sport/:sportId`
- **Description**: Fetch all news related to a specific sport

## Database Schema

### Sport Model
```javascript
{
  name: String (required, unique),
  description: String,
  timestamps: true
}
```

### Tour Model
```javascript
{
  name: String (required),
  sportId: ObjectId (required, ref: 'Sport'),
  startDate: Date (required),
  endDate: Date (required),
  description: String,
  timestamps: true
}
```

### Match Model
```javascript
{
  tourId: ObjectId (required, ref: 'Tour'),
  team1: String (required),
  team2: String (required),
  startTime: Date (required),
  format: String (required, enum: ['T20', 'ODI', 'Test', 'T10']),
  venue: String,
  status: String (enum: ['scheduled', 'live', 'completed', 'cancelled']),
  result: String,
  timestamps: true
}
```

### News Model
```javascript
{
  title: String (required),
  description: String (required),
  matchId: ObjectId (optional, ref: 'Match'),
  tourId: ObjectId (optional, ref: 'Tour'),
  sportId: ObjectId (optional, ref: 'Sport'),
  timestamps: true
}
```

## Performance Optimizations

1. **Database Indexing**: Strategic indexes on frequently queried fields
   - `Sport.name`
   - `Tour.name` and `Tour.sportId`
   - `Match.tourId` and `Match.startTime`
   - `News.matchId`, `News.tourId`, `News.sportId`

2. **Efficient Queries**: 
   - Using `.lean()` for read-only operations
   - Aggregation pipelines for complex queries
   - Selective field projection

3. **Query Optimization**:
   - Compound indexes for multi-field queries
   - Proper use of population and projections

## Error Handling

- Comprehensive error handling middleware
- Validation error handling
- MongoDB-specific error handling (CastError, ValidationError, Duplicate key)
- Development vs Production error responses

## Sample Data

The application automatically seeds the database with sample data including:
- Sports: Cricket, Football
- Tours: IPL 2024, T20 World Cup 2024, Premier League 2024
- Matches: Sample matches for each tour

## Development

### File Structure
```
sports-app/
├── controllers/
│   ├── matchController.js
│   ├── newsController.js
│   └── tourController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   ├── Match.js
│   ├── News.js
│   ├── Sport.js
│   └── Tour.js
├── routes/
│   ├── matchRoutes.js
│   ├── newsRoutes.js
│   └── tourRoutes.js
├── utils/
│   └── seedData.js
├── .env
├── index.js
├── package.json
└── README.md
```

### Scripts
- `npm start`: Start the application with nodemon for development
- `npm test`: Run tests (to be implemented)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.

# Car API

A simple Express.js REST API for managing car records.

## Installation

```bash
npm install
```

## Usage

Start the server:
```bash
npm start
```

The server runs on `http://localhost:3000`

## API Endpoints

### Create a Car
**POST** `/cars`

Request body:
```json
{
  "model": "Civic",
  "maker": "Honda",
  "color": "Blue",
  "year": 2023,
  "price": 25000
}
```

Response:
```json
{
  "id": "1693834567890abc123def",
  "model": "Civic",
  "maker": "Honda",
  "color": "Blue",
  "year": 2023,
  "price": 25000
}
```

### Get All Cars
**GET** `/cars`

Response:
```json
[
  {
    "id": "1693834567890abc123def",
    "model": "Civic",
    "maker": "Honda",
    "color": "Blue",
    "year": 2023,
    "price": 25000
  }
]
```

## Data Storage

Car records are stored as JSON files in the `db/cars/` directory. Each file is named with the car's unique ID (e.g., `1693834567890abc123def.json`).
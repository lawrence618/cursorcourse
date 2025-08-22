# Daily Protein Planner

A simple JavaScript script that uses Google Gemini API to analyze your daily food intake and provide protein planning recommendations.

## Features

- 🍽️ **Food Analysis**: Input what you ate and get protein breakdown
- 🤖 **AI-Powered**: Uses Google Gemini API for accurate nutrition analysis
- 📊 **Detailed Reports**: Shows protein content, gaps, and recommendations
- ⏰ **Meal Timing**: Suggests when to eat additional protein
- 💡 **Actionable Advice**: Specific food suggestions to meet your protein goals

## Prerequisites

- Node.js 18+ (for built-in fetch support)
- Google Gemini API key

## Setup

1. **Get a Google Gemini API Key**:
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Copy the key

2. **Create Environment File**:
   ```bash
   cd demos
   cp .env.example .env
   ```
   
   Then edit `.env` and add your API key:
   ```
   GOOGLE_GEMINI_API_KEY=your_actual_api_key_here
   ```

3. **Install Dependencies**:
   ```bash
   npm install dotenv
   ```

## Usage

Run the script with your daily food intake:

```bash
node protein-planner.js "2 eggs, 1 cup oatmeal, 6oz chicken breast"
```

Or with multiple meals:

```bash
node protein-planner.js "breakfast: 2 eggs and toast, lunch: grilled chicken salad, dinner: salmon with quinoa"
```

## Example Output

```
🍽️  Daily Protein Planner
========================
📝 Analyzing: 2 eggs, 1 cup oatmeal, 6oz chicken breast
🤖 Processing with AI...

📊 PROTEIN ANALYSIS RESULTS
===========================

🍽️  FOOD BREAKDOWN:
  1. 2 eggs
     Protein: 12 grams
     Notes: Complete protein source

  2. 1 cup oatmeal
     Protein: 6 grams
     Notes: Good fiber, moderate protein

  3. 6oz chicken breast
     Protein: 54 grams
     Notes: Excellent lean protein source

📈 DAILY SUMMARY:
  Total Protein: 72 grams
  Daily Target: 150g
  Protein Gap: 78 grams needed

💡 RECOMMENDATIONS:
  1. Add 1 cup Greek yogurt (20g protein) for breakfast
  2. Include 1 scoop protein powder (25g protein) in a smoothie
  3. Snack on 1/4 cup almonds (8g protein) between meals
  4. Consider 4oz tuna (25g protein) for lunch

⏰ MEAL TIMING SUGGESTIONS:
  Spread protein intake throughout the day, especially around workouts

🎯 NEXT STEPS:
  • Focus on adding the recommended protein sources
  • Consider protein timing around workouts
  • Monitor your energy levels throughout the day
```

## Customization

You can modify the script to:
- Change the default protein target (currently 150g)
- Adjust the AI prompt for different analysis focus
- Modify the output format
- Add additional nutrient analysis

## Troubleshooting

- **API Key Error**: Make sure your `.env` file exists and contains the correct API key
- **Network Issues**: Check your internet connection and API key validity
- **Parse Errors**: The AI response might be malformed - try running again

## Notes

- Each run is independent - no data is stored between sessions
- Protein estimates are conservative and AI-generated
- Adjust recommendations based on your specific health goals and dietary restrictions
- The script uses ES modules, so it requires Node.js 18+ or the `--experimental-modules` flag

## License

This is a demo script for educational purposes.

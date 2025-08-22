#!/usr/bin/env node

/**
 * Daily Protein Planner
 * Uses Google Gemini API to analyze food intake and provide protein planning recommendations
 * 
 * Usage: node protein-planner.js "food1, food2, food3"
 * Example: node protein-planner.js "2 eggs, 1 cup oatmeal, 6oz chicken breast"
 */

import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
dotenv.config();

// Configuration
const GEMINI_API_KEY = process.env.GOOGLE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent';

// Default protein targets (grams per day)
const DEFAULT_PROTEIN_TARGET = 150; // Adjust based on your needs

/**
 * Main function to run the protein planner
 */
async function main() {
    try {
        // Validate environment
        if (!GEMINI_API_KEY) {
            console.error('❌ Error: GOOGLE_GEMINI_API_KEY not found in environment variables');
            console.log('Please create a .env file with: GOOGLE_GEMINI_API_KEY=your_api_key_here');
            process.exit(1);
        }

        // Get food input from command line arguments
        const foodInput = process.argv.slice(2).join(' ');
        
        if (!foodInput) {
            console.log('🍽️  Daily Protein Planner');
            console.log('========================');
            console.log('Please provide the foods you ate today:');
            console.log('Example: node protein-planner.js "2 eggs, 1 cup oatmeal, 6oz chicken breast"');
            process.exit(1);
        }


        // Analyze food with Gemini API
        const analysis = await analyzeFoodWithGemini(foodInput);
        
        // Display results
        displayProteinAnalysis(analysis);

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    }
}

/**
 * Send food data to Gemini API for protein analysis
 */
async function analyzeFoodWithGemini(foodInput) {
    const prompt = `You are a nutrition expert. Analyze the following foods eaten in a day and provide:

1. Estimated protein content for each food item
2. Total daily protein intake
3. Protein gap analysis (how much more protein is needed to reach daily target of ${DEFAULT_PROTEIN_TARGET}g)
4. Specific recommendations for additional protein sources
5. Meal timing suggestions

Foods eaten: ${foodInput}

Please respond in this exact JSON format:
{
  "foodAnalysis": [
    {
      "food": "food name",
      "estimatedProtein": "X grams",
      "notes": "brief notes about protein quality"
    }
  ],
  "totalProtein": "X grams",
  "proteinGap": "X grams needed",
  "recommendations": [
    "specific food suggestions with protein amounts"
  ],
  "mealTiming": "suggestions for when to eat additional protein"
}

Keep protein estimates realistic and conservative. Focus on actionable advice.`;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                    parts: [{
                        text: prompt
                    }]
                }]
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`API request failed: ${response.status} ${response.statusText}\nResponse: ${errorText}`);
        }

        const data = await response.json();
        
        if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
            throw new Error('Invalid response format from Gemini API');
        }

        const responseText = data.candidates[0].content.parts[0].text;
        
        // Try to extract JSON from the response
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            throw new Error('Could not parse JSON response from AI');
        }

        return JSON.parse(jsonMatch[0]);

    } catch (error) {
        if (error.name === 'SyntaxError') {
            throw new Error('Failed to parse AI response. Please try again.');
        }
        throw error;
    }
}

/**
 * Display the protein analysis results in a formatted way
 */
function displayProteinAnalysis(analysis) {
    console.log('📊 PROTEIN ANALYSIS RESULTS');
    console.log('===========================\n');

    // Food breakdown
    console.log('🍽️  FOOD BREAKDOWN:');
    analysis.foodAnalysis.forEach((item, index) => {
        console.log(`  ${index + 1}. ${item.food}`);
        console.log(`     Protein: ${item.estimatedProtein}`);
        if (item.notes) {
            console.log(`     Notes: ${item.notes}`);
        }
        console.log('');
    });

    // Summary
    console.log('📈 DAILY SUMMARY:');
    console.log(`  Total Protein: ${analysis.totalProtein}`);
    console.log(`  Daily Target: ${DEFAULT_PROTEIN_TARGET}g`);
    console.log(`  Protein Gap: ${analysis.proteinGap}\n`);

    // Recommendations
    console.log('💡 RECOMMENDATIONS:');
    analysis.recommendations.forEach((rec, index) => {
        console.log(`  ${index + 1}. ${rec}`);
    });
    console.log('');

    // Meal timing
    if (analysis.mealTiming) {
        console.log('⏰ MEAL TIMING SUGGESTIONS:');
        console.log(`  ${analysis.mealTiming}\n`);
    }

    // Final advice
    console.log('🎯 NEXT STEPS:');
    if (analysis.proteinGap.includes('needed') || analysis.proteinGap.includes('more')) {
        console.log('  • Focus on adding the recommended protein sources');
        console.log('  • Consider protein timing around workouts');
        console.log('  • Monitor your energy levels throughout the day');
    } else {
        console.log('  • Great job meeting your protein target!');
        console.log('  • Maintain consistency with your current approach');
        console.log('  • Consider protein quality and timing for optimization');
    }
}

/**
 * Handle graceful shutdown
 */
process.on('SIGINT', () => {
    console.log('\n\n👋 Thanks for using Daily Protein Planner!');
    process.exit(0);
});

// Run the main function
main().catch(error => {
    console.error('❌ Unexpected error:', error);
    process.exit(1);
});

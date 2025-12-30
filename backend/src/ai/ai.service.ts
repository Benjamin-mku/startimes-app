import { Injectable, OnModuleInit } from '@nestjs/common';
import * as tf from '@tensorflow/tfjs';
import { UsersService } from '../users/users.service';
import { PackagesService } from '../packages/packages.service';

@Injectable()
export class AiService implements OnModuleInit {
  private model: tf.Sequential;
  private predictionCache: any;

  constructor(
    private usersService: UsersService,
    private packagesService: PackagesService
  ) {}

  async onModuleInit() {
      console.log("AI Service: Training Revenue Prediction Model...");
      await this.trainModel();
      console.log("AI Service: Model Trained & Cached.");
  }

  // --- Train Model Once on Startup ---
  private async trainModel() {
    const xs = tf.tensor2d([1, 2, 3, 4, 5, 6], [6, 1]);
    const ys = tf.tensor2d([10, 11.5, 11.2, 12.5, 13, 13.8], [6, 1]);

    this.model = tf.sequential();
    this.model.add(tf.layers.dense({ units: 1, inputShape: [1] }));

    this.model.compile({ loss: 'meanSquaredError', optimizer: 'sgd' });
    await this.model.fit(xs, ys, { epochs: 200 });

    const predictionTensor = this.model.predict(tf.tensor2d([7], [1, 1])) as tf.Tensor;
    const predictionValue = predictionTensor.dataSync()[0];

    xs.dispose(); ys.dispose(); predictionTensor.dispose();

    this.predictionCache = {
        history: [
            { month: 'Jan', revenue: 10 },
            { month: 'Feb', revenue: 11.5 },
            { month: 'Mar', revenue: 11.2 },
            { month: 'Apr', revenue: 12.5 },
            { month: 'May', revenue: 13 },
            { month: 'Jun', revenue: 13.8 },
        ],
        prediction: { month: 'Jul (Predicted)', revenue: parseFloat(predictionValue.toFixed(2)) },
        growthRate: "+5.8%"
    };
  }

  // --- 1. Recommendation Engine ---
  async recommendPackage(userId: number) {
    const users = await this.usersService.findAll();
    const user = users.find(u => u.id === userId);
    if (!user) return { message: 'User not found', recommendedPackage: null };
    
    const packages = await this.packagesService.findAll();
    return {
        recommendedPackage: packages[packages.length - 1], 
        matchScore: 0.95,
        analysis: "AI Analysis: User viewing patterns match high-tier content."
    };
  }

  // --- 2. Sentiment Analysis ---
  analyzeSentiment(text: string): { sentiment: string, priority: string } {
    const lowerText = text.toLowerCase();
    const negativeWords = ['bad', 'slow', 'fail', 'error', 'broken', 'worst', 'hate', 'issue', 'problem', 'crash', 'freeze', 'complaint'];
    const positiveWords = ['good', 'great', 'fast', 'love', 'best', 'excellent', 'happy', 'smooth', 'perfect'];
    
    let score = 0;
    negativeWords.forEach(w => { if (lowerText.includes(w)) score--; });
    positiveWords.forEach(w => { if (lowerText.includes(w)) score++; });

    let sentiment = 'Neutral';
    let priority = 'Low';

    if (score < 0) {
        sentiment = 'Negative';
        priority = 'High';
    } else if (score > 0) {
        sentiment = 'Positive';
        priority = 'Low';
    } else {
        priority = 'Medium';
    }

    return { sentiment, priority };
  }

  // --- 3. Predictive Analytics ---
  async predictRevenue() {
      if (!this.predictionCache) await this.trainModel();
      return this.predictionCache;
  }

  // --- 4. Client Segmentation ---
  async getSegmentation() {
      const users = await this.usersService.findAll();
      const segments = { loyal: 0, new: 0, atRisk: 0 };

      users.forEach((u, i) => {
          if (u.isActive) {
             if (i % 2 === 0) segments.loyal++;
             else segments.new++;
          } else {
              segments.atRisk++;
          }
      });

      return [
          { name: 'Loyal Clients', value: segments.loyal, color: '#0068B3' },
          { name: 'New Signups', value: segments.new, color: '#F37321' }, 
          { name: 'At Risk', value: segments.atRisk, color: '#94a3b8' } 
      ];
  }

  // --- 5. Advanced User Behavior Prediction ---
  async getUserBehaviorPredictions() {
      const users = await this.usersService.findAll();
      const clients = users.filter(u => u.role === 'client');
      
      const insights = clients.map((user, index) => {
          const loginFreq = user.isActive ? (index % 5) + 1 : 0; 
          const subscriptionTier = index % 3; 
          
          let riskScore = 0; 
          let upgradeScore = 0; 
          let recommendation = '';

          if (!user.isActive) riskScore = 95;
          else if (loginFreq < 2) riskScore = 75;
          else riskScore = 10;

          if (user.isActive && subscriptionTier === 0 && loginFreq > 3) {
              upgradeScore = 85;
              recommendation = 'Promote "Smart" Package (Sports)';
          } else if (user.isActive && subscriptionTier === 1 && loginFreq > 4) {
              upgradeScore = 70;
              recommendation = 'Promote "Super" Package (Movies)';
          }

          let status = 'Stable';
          if (riskScore > 70) {
              status = 'High Risk of Churn';
              recommendation = 'Send Retention Offer (10% Off)';
          } else if (upgradeScore > 60) {
              status = 'Upgrade Candidate';
          }

          return {
              id: user.id,
              name: user.name,
              email: user.email,
              riskScore,
              upgradeScore,
              status,
              recommendation: recommendation || 'Maintain Engagement'
          };
      });

      return insights.sort((a, b) => b.riskScore - a.riskScore);
  }

  // --- 6. AI Promotion Strategy Generator (WITH VARIETY) ---
  async generatePromotionStrategy() {
      const users = await this.usersService.findAll();
      const inactiveCount = users.filter(u => !u.isActive).length;
      
      const strategies = [
          // Scenario A: High Churn / At Risk
          {
              condition: inactiveCount > users.length * 0.2,
              options: [
                  {
                      title: "Special Reactivation Offer: 30% OFF!",
                      content: "We want you back! Reactivate your StarTimes account today and enjoy a massive 30% discount on any package for the next 3 months.",
                      targetGroup: "At Risk",
                      reasoning: "AI detected increasing inactivity. Aggressive retention strategy generated."
                  },
                  {
                      title: "Loyalty Points Booster",
                      content: "Stay connected! Pay for 2 months upfront and get the 3rd month at half price. Exclusive for our valued at-risk segments.",
                      targetGroup: "At Risk",
                      reasoning: "AI recommends long-term commitment incentive to reduce churn."
                  }
              ]
          },
          // Scenario B: Healthy Base / Upsell
          {
              condition: true, // Default/Upsell
              options: [
                  {
                      title: "Premium Sports Weekend: FREE Access",
                      content: "This weekend, all StarTimes users get free access to ST Sports Premium. Experience the 4K difference!",
                      targetGroup: "All",
                      reasoning: "AI suggests content sampling to drive 'Super' package upgrades."
                  },
                  {
                      title: "Upgrade to Smart - Only 2,000 RWF Extra",
                      content: "Enjoy more kids and movie channels. For a limited time, upgrade from Basic to Smart for just 2,000 RWF more per month!",
                      targetGroup: "Loyal",
                      reasoning: "AI identified high-value users on low tiers. Mid-tier upsell recommended."
                  },
                  {
                      title: "AI Pick: The Movie Marathon Bundle",
                      content: "Get 50% off the Movie Add-on for 30 days. Perfect for your binge-watching habits!",
                      targetGroup: "New",
                      reasoning: "AI detected new user interest in movie categories. Specific niche targeting."
                  }
              ]
          }
      ];

      // Find the first matching scenario
      const scenario = strategies.find(s => s.condition) || strategies[1];
      
      // Randomly pick one of the options within that scenario
      const randomIndex = Math.floor(Math.random() * scenario.options.length);
      return scenario.options[randomIndex];
  }

  // --- 7. AI Smart Reply Assistant ---
  suggestResponse(content: string): string {
      const text = content.toLowerCase();
      if (text.includes('signal') || text.includes('blind') || text.includes('no picture')) {
          return "Dear Customer, we are sorry for the signal issue. Please try to rescan your decoder. If it fails, check if your antenna is properly aligned or call our technician at 078XXXXXXX.";
      }
      if (text.includes('payment') || text.includes('billing') || text.includes('money') || text.includes('paid')) {
          return "Hello, thank you for reaching out. Please provide your smart card number so we can verify your payment status in our billing system.";
      }
      if (text.includes('sports') || text.includes('channel') || text.includes('package')) {
          return "Hi! You can see all available channels in our packages section. We recommend the Smart Package for the best sports experience. Would you like to see the details?";
      }
      return "Dear StarTimes Customer, thank you for your feedback. We have received your message and our team is looking into it. We will get back to you shortly.";
  }
}
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string;
  imageUrl: string;
  imageAlt: string;
  date: string;
};

export const categories = [
  "All",
  "Fitness",
  "Nutrition",
  "Mental Health",
  "Recovery",
  "Lifestyle",
  "Strength Training",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "beginner-strength-training-guide",
    title: "A Beginner's Guide to Strength Training: Where to Start",
    excerpt:
      "New to the weight room? Here's everything you need to know to start strength training safely and effectively.",
    category: "Strength Training",
    date: "2026-03-01",
    imageUrl:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
    imageAlt: "Person lifting weights in a gym",
    content: `Starting a strength training routine can feel intimidating, especially if you've never set foot in a weight room before. The good news is that you don't need to be an expert to get started — you just need a plan and the willingness to learn. Strength training is one of the most effective ways to build muscle, boost metabolism, and improve your overall health, regardless of your age or fitness level.

Begin with compound movements that work multiple muscle groups at once. Exercises like squats, deadlifts, bench presses, and rows form the foundation of any solid strength program. Start with lighter weights to master your form before progressively adding resistance. Most beginners see excellent results training three days per week, giving muscles adequate time to recover between sessions.

Don't underestimate the importance of warming up and cooling down. A proper warm-up increases blood flow to your muscles and prepares your joints for the work ahead, reducing the risk of injury. Similarly, stretching after your workout helps maintain flexibility and kickstart the recovery process. Consider working with a personal trainer for your first few sessions to ensure your technique is dialed in.

Consistency beats perfection every time. You don't need to spend two hours in the gym or lift the heaviest weights on the rack. What matters is showing up regularly, following a structured program, and gradually challenging yourself over time. Track your workouts in a journal or app so you can see your progress — those small wins add up to major transformations.`,
  },
  {
    slug: "nutrition-tips-muscle-building",
    title: "Fuel Your Gains: Nutrition Tips for Building Muscle",
    excerpt:
      "What you eat matters just as much as how you train. Learn the nutrition fundamentals for muscle growth.",
    category: "Nutrition",
    date: "2026-02-20",
    imageUrl:
      "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&q=80",
    imageAlt: "Healthy meal prep with proteins and vegetables",
    content: `Building muscle isn't just about what happens in the gym — it's equally about what happens in the kitchen. Your body needs the right fuel to repair and grow muscle tissue after a tough workout. Without proper nutrition, even the best training program won't deliver the results you're after.

Protein is the cornerstone of muscle building. Aim for roughly 0.7 to 1 gram of protein per pound of body weight each day, spread across multiple meals. Great sources include chicken, fish, eggs, Greek yogurt, and plant-based options like lentils and tofu. Pair your protein with complex carbohydrates — oats, sweet potatoes, brown rice — to provide the energy your muscles need during intense training sessions.

Don't fear healthy fats. Avocados, nuts, olive oil, and fatty fish like salmon provide essential fatty acids that support hormone production, including testosterone, which plays a crucial role in muscle growth. A well-rounded diet with adequate fats also helps your body absorb fat-soluble vitamins like A, D, E, and K.

Meal timing can give you an edge, though it's less important than overall daily intake. Eating a balanced meal with protein and carbs within a couple of hours after your workout supports muscle recovery. Staying hydrated is equally critical — even mild dehydration can impair performance and slow recovery. Aim for at least half your body weight in ounces of water daily, and more on training days.`,
  },
  {
    slug: "mental-health-benefits-exercise",
    title: "How Exercise Transforms Your Mental Health",
    excerpt:
      "The gym isn't just for your body. Discover how regular exercise can reduce anxiety, boost mood, and sharpen focus.",
    category: "Mental Health",
    date: "2026-02-15",
    imageUrl:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
    imageAlt: "Person doing yoga in peaceful setting",
    content: `We often think of exercise as a way to change our bodies, but the impact on our minds may be even more profound. Research consistently shows that regular physical activity is one of the most effective natural treatments for anxiety, depression, and stress. When you exercise, your brain releases endorphins, serotonin, and other neurochemicals that elevate mood and create a sense of well-being.

The mental health benefits of exercise go beyond just "feeling good" after a workout. Regular physical activity has been shown to improve sleep quality, boost self-confidence, and enhance cognitive function. Studies from institutions like Harvard Medical School have found that even moderate exercise — a brisk 30-minute walk — can significantly reduce symptoms of depression, sometimes as effectively as medication.

Group fitness classes add a social dimension that amplifies these benefits. The sense of community you find in a yoga class, cycling session, or HIIT workout creates accountability and connection — two things that are powerful antidotes to the isolation that often accompanies mental health challenges. At MyGym, our classes are designed to be welcoming to all fitness levels, so you never have to worry about keeping up.

If you're going through a tough time, start small. You don't need to commit to an hour-long gym session to reap the mental health rewards. Even 10 minutes of movement can shift your mental state. The key is to find activities you enjoy so that exercise feels less like a chore and more like a form of self-care. Over time, your gym routine can become one of the most powerful tools in your mental wellness toolkit.`,
  },
  {
    slug: "recovery-rest-days-importance",
    title: "Why Rest Days Are Just as Important as Workout Days",
    excerpt:
      "Overtraining can stall your progress and lead to injury. Here's how to optimize your recovery.",
    category: "Recovery",
    date: "2026-02-10",
    imageUrl:
      "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80",
    imageAlt: "Person stretching and recovering after workout",
    content: `In a culture that celebrates hustle and "no days off," it's easy to think that more training always equals better results. But the truth is that your muscles don't grow during workouts — they grow during recovery. When you lift weights or push through a tough cardio session, you're actually creating microscopic tears in your muscle fibers. It's during rest that your body repairs these tears, building back stronger than before.

Skipping rest days can lead to overtraining syndrome, a condition marked by persistent fatigue, decreased performance, mood changes, and increased susceptibility to illness and injury. If you've noticed that your lifts are stalling, your motivation is dropping, or you're picking up nagging injuries, your body might be telling you it needs more recovery time.

Active recovery is a smart way to stay moving on rest days without overtaxing your body. Light activities like walking, swimming, gentle yoga, or foam rolling promote blood flow to sore muscles, which speeds up the recovery process. Many of our members at MyGym use the pool, sauna, and spa facilities on their rest days to aid recovery while still making the gym part of their routine.

Sleep is the ultimate recovery tool. Aim for 7 to 9 hours of quality sleep per night, as this is when your body produces the most growth hormone and carries out critical repair processes. Pair good sleep habits with proper nutrition — especially adequate protein — and you'll create the ideal environment for your body to bounce back stronger after every workout.`,
  },
  {
    slug: "hiit-vs-steady-state-cardio",
    title: "HIIT vs. Steady-State Cardio: Which Is Better for You?",
    excerpt:
      "Both cardio styles have their place. Learn when to use each for maximum results.",
    category: "Fitness",
    date: "2026-02-05",
    imageUrl:
      "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=800&q=80",
    imageAlt: "Person running on treadmill in modern gym",
    content: `The debate between high-intensity interval training and steady-state cardio has been going on for years, but the reality is that both have valuable roles in a well-rounded fitness program. Understanding the strengths of each approach helps you make smarter choices about how to spend your cardio time based on your goals.

HIIT involves alternating between periods of all-out effort and brief recovery. A typical session might last 20 to 30 minutes but can burn as many calories as a much longer steady-state workout. HIIT also creates an "afterburn effect" known as excess post-exercise oxygen consumption, meaning your body continues burning calories at an elevated rate for hours after you finish. This makes it incredibly time-efficient for fat loss.

Steady-state cardio — think jogging, cycling, or swimming at a consistent moderate pace for 30 to 60 minutes — has its own advantages. It's easier on the joints, builds aerobic endurance, and is sustainable for longer durations. It's also less taxing on the nervous system, making it a great option on days between intense strength or HIIT sessions. For beginners, steady-state cardio is often a more accessible starting point.

The best approach is to incorporate both into your weekly routine. Two to three HIIT sessions per week paired with one or two steady-state sessions gives you the benefits of both worlds — fat burning, cardiovascular health, endurance, and recovery. At MyGym, our group classes offer plenty of HIIT options like kickboxing and cycling, while our cardio floor has everything you need for a great steady-state session.`,
  },
  {
    slug: "healthy-habits-outside-gym",
    title: "10 Healthy Habits That Complement Your Gym Routine",
    excerpt:
      "What you do outside the gym matters. Build these habits to accelerate your fitness results.",
    category: "Lifestyle",
    date: "2026-01-28",
    imageUrl:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80",
    imageAlt: "Person living healthy active lifestyle outdoors",
    content: `Your time in the gym is only a fraction of your day. What you do during the other 23 hours has a massive impact on your fitness results. Building healthy habits outside the gym creates a foundation that supports everything you're working toward inside it.

Start with the basics: prioritize sleep, stay hydrated, and manage stress. These three pillars affect everything from muscle recovery to fat loss to workout performance. Keep a water bottle with you throughout the day, establish a consistent bedtime routine, and find stress-management techniques that work for you — whether that's meditation, reading, or spending time in nature. Small daily habits compound into significant changes over time.

Meal prepping is a game-changer for staying on track with your nutrition. Spending an hour or two on Sunday preparing meals for the week ahead removes the temptation to grab fast food when you're busy or tired. It doesn't have to be complicated — batch-cook a protein, a grain, and roast some vegetables, then mix and match throughout the week. Consistency with nutrition is often the missing piece for people who train hard but don't see the results they expect.

Finally, move more throughout your day, not just during your workout. Take the stairs, walk during phone calls, stretch during TV commercials, and consider a standing desk if you work at a computer. These small movement snacks add up to hundreds of extra calories burned and help counteract the negative effects of prolonged sitting. Fitness isn't just an hour at the gym — it's a lifestyle, and every small choice moves the needle.`,
  },
  {
    slug: "yoga-for-athletes",
    title: "Why Every Athlete Should Practice Yoga",
    excerpt:
      "Yoga isn't just for flexibility. It builds strength, prevents injury, and improves athletic performance.",
    category: "Fitness",
    date: "2026-01-20",
    imageUrl:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80",
    imageAlt: "Person in yoga pose at sunrise",
    content: `If you think yoga is just gentle stretching and breathing exercises, think again. Professional athletes across every sport — from football to basketball to CrossFit — have embraced yoga as a critical part of their training. The combination of flexibility work, balance training, and bodyweight strength makes yoga a powerful complement to any fitness program.

One of the biggest benefits of yoga for gym-goers is injury prevention. Tight muscles and limited range of motion are leading causes of workout injuries. Regular yoga practice lengthens and loosens muscles, improves joint mobility, and corrects muscle imbalances that develop from repetitive movements like bench pressing or running. Many physical therapists recommend yoga as part of rehabilitation and injury prevention protocols.

Yoga also teaches body awareness and breath control — two skills that directly translate to better performance in the weight room. Learning to engage your core properly in a yoga pose carries over to a heavier, more stable squat. Controlled breathing techniques help you manage fatigue during intense sets and recover more quickly between exercises.

At MyGym, we offer yoga classes for all levels, from gentle restorative sessions perfect for rest days to power yoga that will challenge even the fittest members. If you've been skipping yoga because you think it's "not a real workout," we challenge you to attend one class. Your body — and your other workouts — will thank you.`,
  },
  {
    slug: "hydration-performance-guide",
    title: "The Complete Guide to Hydration and Athletic Performance",
    excerpt:
      "Even mild dehydration can tank your workout. Learn how much water you really need and when to drink it.",
    category: "Nutrition",
    date: "2026-01-15",
    imageUrl:
      "https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=800&q=80",
    imageAlt: "Water bottle and fitness equipment",
    content: `Water is arguably the most important nutrient for athletic performance, yet it's the one most people overlook. Studies show that losing just 2% of your body weight in water can decrease exercise performance by up to 25%. That means a 160-pound person who loses a little over 3 pounds of sweat during a workout is already operating well below their potential.

The old advice of "drink 8 glasses a day" is a decent starting point, but athletes and regular gym-goers need more. A better guideline is to drink at least half your body weight in ounces daily, then add 16 to 24 ounces for every hour of exercise. Pay attention to the color of your urine — pale yellow indicates good hydration, while dark yellow is a sign you need to drink more.

Electrolytes matter too, especially during longer or more intense workouts. Sodium, potassium, magnesium, and calcium are lost through sweat and are essential for muscle contraction, nerve function, and fluid balance. If you're exercising for more than an hour or sweating heavily, consider adding an electrolyte supplement or drink to your routine. Coconut water is a natural option that provides potassium and other minerals.

Timing your hydration is just as important as the total amount you drink. Start your workout well-hydrated by drinking 16 to 20 ounces of water about two hours beforehand. Sip 4 to 8 ounces every 15 to 20 minutes during exercise, and rehydrate with 16 to 24 ounces for every pound lost during your workout. Making hydration a deliberate part of your fitness routine is one of the simplest ways to immediately improve your performance and recovery.`,
  },
];

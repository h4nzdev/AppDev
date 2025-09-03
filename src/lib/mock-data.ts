import type { Clinic, User, Appointment, HealthTip } from './types';

export const mockClinics: Clinic[] = [
  {
    id: 'clinic-1',
    name: 'Serenity Health Clinic',
    specialization: 'General Practice',
    address: '123 Wellness Way, Suite 100, Healtheville',
    doctors: [
      { id: 'doc-1', name: 'Dr. Evelyn Reed', specialization: 'Family Medicine', availability: 'morning' },
      { id: 'doc-2', name: 'Dr. Marcus Thorne', specialization: 'Pediatrics', availability: 'afternoon' },
    ],
    reviews: [
      { id: 1, userName: 'Alice Johnson', rating: 5, comment: 'Wonderful staff and doctors. Very caring.' },
      { id: 2, userName: 'Bob Williams', rating: 4, comment: 'Clean facility, but wait times can be long.' },
    ],
  },
  {
    id: 'clinic-2',
    name: 'Vitality Dental Care',
    specialization: 'Dentistry',
    address: '456 Smile Street, Toothville',
    doctors: [
      { id: 'doc-3', name: 'Dr. Clara Dane', specialization: 'General Dentistry', availability: 'all-day' },
      { id: 'doc-4', name: 'Dr. Leo Grant', specialization: 'Orthodontics', availability: 'morning' },
    ],
    reviews: [
      { id: 3, userName: 'Charlie Brown', rating: 5, comment: 'Best dental experience I\'ve ever had!' },
    ],
  },
  {
    id: 'clinic-3',
    name: 'Horizon Dermatology',
    specialization: 'Dermatology',
    address: '789 Skin Avenue, Glow City',
    doctors: [
      { id: 'doc-5', name: 'Dr. Olivia Chen', specialization: 'Cosmetic Dermatology', availability: 'afternoon' },
    ],
    reviews: [
      { id: 4, userName: 'Diana Prince', rating: 5, comment: 'Dr. Chen is amazing. My skin has never looked better.' },
      { id: 5, userName: 'Steve Trevor', rating: 4, comment: 'Professional and effective treatments.' },
    ],
  },
];

export const mockUsers: User[] = [
    { id: 'user-1', name: 'Hanz Christian Angelo', email: 'hanz@example.com' },
];

export const mockAppointments: Appointment[] = [];


export const mockHealthTips: HealthTip[] = [
  {
    id: 1,
    title: 'The Importance of a Balanced Diet',
    category: 'Nutrition',
    content: 'A balanced diet is crucial for good health and well-being. It provides your body with the nutrients it needs to function correctly. Without balanced nutrition, your body is more prone to disease, infection, fatigue, and low performance. A balanced diet includes a variety of foods from the following groups: fruits, vegetables, grains, protein, and dairy. Try to eat a rainbow of fruits and vegetables to ensure you get a wide range of vitamins and minerals.'
  },
  {
    id: 2,
    title: 'Benefits of Regular Exercise',
    category: 'Fitness',
    content: 'Regular physical activity is one of the most important things you can do for your health. Being physically active can improve your brain health, help manage weight, reduce the risk of disease, strengthen bones and muscles, and improve your ability to do everyday activities. Adults should aim for at least 150 minutes of moderate-intensity aerobic activity, or 75 minutes of vigorous-intensity aerobic activity, each week.'
  },
  {
    id: 3,
    title: 'Getting a Good Night\'s Sleep',
    category: 'Mental Wellness',
    content: 'Sleep is essential for your physical and mental health. It plays a critical role in immune function, metabolism, memory, learning, and other vital functions. Most adults need 7 to 9 hours of sleep per night. To improve your sleep quality, stick to a regular sleep schedule, create a relaxing bedtime routine, make sure your bedroom is dark and quiet, and avoid large meals, caffeine, and alcohol before bedtime.'
  },
    {
    id: 4,
    title: 'Hydration: More Than Just Quenching Thirst',
    category: 'Nutrition',
    content: 'Staying hydrated is key to maintaining a healthy body and mind. Water regulates body temperature, keeps joints lubricated, prevents infections, delivers nutrients to cells, and keeps organs functioning properly. Being well-hydrated also improves sleep quality, cognition, and mood. While the general advice is to drink eight 8-ounce glasses a day, your needs may vary based on activity level, age, and climate.'
  }
];

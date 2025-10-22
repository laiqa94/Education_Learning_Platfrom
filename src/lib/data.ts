import type { User, Course, ProgressData } from './types';
import { placeholderImages } from './placeholder-images';

export const user: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/user/100/100',
};

const getImageUrl = (id: string) => {
    const image = placeholderImages.find(img => img.id === id);
    return image ? image.imageUrl : 'https://picsum.photos/seed/placeholder/600/400';
}
const getImageHint = (id: string) => {
    const image = placeholderImages.find(img => img.id === id);
    return image ? image.imageHint : 'placeholder';
}


export const courses: Course[] = [
  {
    id: 'algebra-101',
    title: 'Algebra 101',
    description: 'Master the fundamentals of algebra, from linear equations to polynomials.',
    category: 'Mathematics',
    imageUrl: getImageUrl('algebra-course'),
    imageHint: getImageHint('algebra-course'),
    progress: 60,
    lessons: [
      {
        id: 'l1',
        title: 'Introduction to Variables',
        duration: 15,
        content: 'In algebra, a variable is a symbol, usually a letter, that represents an unknown value. For example, in the equation x + 2 = 5, "x" is the variable. We can solve for x to find its value. In this case, x = 3.',
        quiz: [
          { id: 'q1', question: 'In the equation 2y = 8, what is the variable?', options: ['2', 'y', '8', '='], correctAnswer: 'y' },
          { id: 'q2', question: 'What is the value of z if z - 5 = 10?', options: ['5', '10', '15', '20'], correctAnswer: '15' },
        ],
      },
      {
        id: 'l2',
        title: 'Solving Linear Equations',
        duration: 25,
        content: 'A linear equation is an equation for a straight line. These equations are typically in the form y = mx + b, where m is the slope and b is the y-intercept. To solve them, you isolate the variable on one side of the equation.',
        quiz: [
          { id: 'q1', question: 'What is the slope in the equation y = 3x + 5?', options: ['y', 'x', '3', '5'], correctAnswer: '3' },
          { id: 'q2', question: 'Solve for x: 4x - 7 = 9', options: ['2', '3', '4', '5'], correctAnswer: '4' },
        ],
      },
    ],
  },
  {
    id: 'history-of-space',
    title: 'The History of Space Exploration',
    description: 'Journey through time from the first rockets to the latest Mars rovers.',
    category: 'History',
    imageUrl: getImageUrl('space-course'),
    imageHint: getImageHint('space-course'),
    progress: 25,
    lessons: [
       {
        id: 'l1',
        title: 'The Space Race',
        duration: 20,
        content: 'The Space Race was a 20th-century competition between two Cold War rivals, the Soviet Union (USSR) and the United States (US), for supremacy in spaceflight capability. It had its origins in the missile-based nuclear arms race between the two nations that occurred following World War II.',
        quiz: [
          { id: 'q1', question: 'Which two countries were the main rivals in the Space Race?', options: ['USA and China', 'USSR and USA', 'Germany and UK', 'Japan and USSR'], correctAnswer: 'USSR and USA' },
          { id: 'q2', question: 'What was the name of the first artificial satellite, launched by the Soviet Union?', options: ['Explorer 1', 'Vostok 1', 'Sputnik 1', 'Apollo 11'], correctAnswer: 'Sputnik 1' },
        ],
      },
    ],
  },
  {
    id: 'intro-to-python',
    title: 'Introduction to Python',
    description: 'Learn the basics of Python, one of the most popular programming languages.',
    category: 'Programming',
    imageUrl: getImageUrl('python-course'),
    imageHint: getImageHint('python-course'),
    progress: 80,
    lessons: [
      {
        id: 'l1',
        title: 'Hello, Python!',
        duration: 10,
        content: 'Python is a high-level, interpreted programming language known for its simple syntax. Your first program in Python will likely be printing "Hello, World!" to the console. This is done with the print() function.',
        quiz: [
          { id: 'q1', question: 'What function is used to display text in Python?', options: ['display()', 'print()', 'show()', 'output()'], correctAnswer: 'print()' },
          { id: 'q2', question: 'Is Python a compiled or interpreted language?', options: ['Compiled', 'Interpreted'], correctAnswer: 'Interpreted' },
        ],
      },
    ],
  },
  {
    id: 'biology-basics',
    title: 'Biology Basics',
    description: 'Explore the fascinating world of living organisms, from cells to ecosystems.',
    category: 'Science',
    imageUrl: getImageUrl('biology-course'),
    imageHint: getImageHint('biology-course'),
    progress: 0,
    lessons: [
       {
        id: 'l1',
        title: 'The Cell',
        duration: 20,
        content: 'The cell is the basic structural and functional unit of all known living organisms. It is the smallest unit of life that can replicate independently. Cells are often called the "building blocks of life".',
        quiz: [
          { id: 'q1', question: 'What is the basic unit of life?', options: ['The Atom', 'The Molecule', 'The Cell', 'The Organ'], correctAnswer: 'The Cell' },
          { id: 'q2', question: 'What is the powerhouse of the cell?', options: ['Nucleus', 'Ribosome', 'Mitochondrion', 'Cytoplasm'], correctAnswer: 'Mitochondrion' },
        ],
      },
    ],
  },
];

export const progressData: ProgressData[] = [
  { month: 'Jan', score: 65 },
  { month: 'Feb', score: 72 },
  { month: 'Mar', score: 78 },
  { month: 'Apr', score: 80 },
  { month: 'May', score: 85 },
  { month: 'Jun', score: 92 },
];

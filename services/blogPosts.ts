import type { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    slug: 'understanding-compound-interest',
    title: 'The Power of Compound Interest',
    content: `
      <p>Compound interest has been called the eighth wonder of the world. But what is it, and how does it work? Simply put, it's interest on interest.</p>
      <p>When you invest money, you earn interest on your principal. With compound interest, you also start earning interest on the accumulated interest. This snowball effect can dramatically grow your wealth over time.</p>
      <h2>An Example</h2>
      <p>Imagine you invest $1,000 at a 10% annual interest rate. After one year, you'll have $1,100. The next year, you earn 10% on $1,100, not just the original $1,000. This means you earn $110 in interest, bringing your total to $1,210.</p>
      <p>This may not seem like much at first, but over decades, the growth becomes exponential. That's why starting to save and invest early is so crucial. You can see this in action with our <a href="/#/">free calculators</a>.</p>
    `,
  },
  {
    slug: 'pythagorean-theorem-in-real-life',
    title: 'Pythagorean Theorem in Real Life',
    content: `
      <p>The Pythagorean theorem (a² + b² = c²) is a fundamental principle of geometry, but it's not just for textbook problems. It has numerous real-world applications.</p>
      <h2>Construction and Navigation</h2>
      <p>For example, in construction, builders use it to ensure corners are perfectly square. If you measure 3 units along one wall and 4 units along the adjacent wall, the diagonal distance between those two points should be exactly 5 units for a perfect 90-degree angle.</p>
      <p>In navigation, it can be used to find the shortest distance between two points on a grid. If you need to travel 8 miles east and 6 miles north, the direct "as the crow flies" distance is the hypotenuse of the right triangle you've formed: √(8² + 6²) = √100 = 10 miles. Our <a href="/#/">Formula Library</a> can help you solve it instantly.</p>
    `,
  },
];
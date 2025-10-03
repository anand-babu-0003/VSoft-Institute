
import type { Banner, Course, Instructor, BlogPost, Testimonial } from './types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/fallback/600/400';
}
const findImageHint = (id: string) => {
    return PlaceHolderImages.find(img => img.id === id)?.imageHint || 'placeholder';
}

export const instructors: Instructor[] = [
  { id: 'instr-1', name: 'John Doe', bio: 'Expert in full-stack development with over 10 years of experience building scalable web applications.', photoUrl: findImage('trainer-1'), imageId: 'trainer-1', specialization: 'Full Stack Development' },
  { id: 'instr-2', name: 'Jane Smith', bio: 'A certified ethical hacker and cybersecurity professional dedicated to making the digital world safer.', photoUrl: findImage('trainer-2'), imageId: 'trainer-2', specialization: 'Cyber Security' },
  { id: 'instr-3', name: 'Peter Jones', bio: 'AI and Machine Learning enthusiast with a passion for data-driven solutions and intelligent systems.', photoUrl: findImage('trainer-3'), imageId: 'trainer-3', specialization: 'AI & Machine Learning' },
  { id: 'instr-4', name: 'Emily White', bio: 'Cloud architect specializing in AWS and Azure, helping businesses leverage the power of the cloud.', photoUrl: findImage('trainer-4'), imageId: 'trainer-4', specialization: 'Cloud Computing' },
];

export const courses: Course[] = [
  {
    id: 'course-1',
    title: 'Full Stack Web Development',
    category: 'Full Stack',
    description: 'Master front-end and back-end technologies to build complete web applications.',
    longDescription: 'This comprehensive course covers everything you need to become a full-stack developer. You will learn to build dynamic, data-driven web applications using modern technologies like React for the frontend and Node.js for the backend. We will cover HTML, CSS, JavaScript, databases, REST APIs, and deployment.',
    prising: 499,
    duration: '12 Weeks',
    rating: 4.8,
    startDate: '2024-10-01',
    instructorId: 'instr-1',
    image: findImage('course-full-stack'),
    imageId: 'course-full-stack',
    tags: ['React', 'Node.js', 'JavaScript', 'WebDev'],
    syllabus: [
        { title: 'Module 1: HTML & CSS Fundamentals', content: 'Learn the building blocks of the web, including semantic HTML and modern CSS layouts like Flexbox and Grid.' },
        { title: 'Module 2: Advanced JavaScript', content: 'Dive deep into JavaScript concepts like closures, promises, async/await, and ES6+ features.' },
        { title: 'Module 3: React & State Management', content: 'Master the React library for building interactive user interfaces and manage application state with Redux or Context API.' },
        { title: 'Module 4: Backend with Node.js & Express', content: 'Build robust REST APIs, handle databases, and manage server-side logic.' },
    ]
  },
  {
    id: 'course-2',
    title: 'Advanced Cyber Security',
    category: 'Cyber Security',
    description: 'Learn to protect systems and networks from digital attacks. Become a certified expert.',
    longDescription: 'In an increasingly digital world, cybersecurity is more important than ever. This course provides hands-on training in ethical hacking, penetration testing, network security, and cryptography. You will learn to identify vulnerabilities, mitigate risks, and respond to security incidents.',
    prising: 699,
    duration: '16 Weeks',
    rating: 4.9,
    startDate: '2024-10-15',
    instructorId: 'instr-2',
    image: findImage('course-cyber-security'),
    imageId: 'course-cyber-security',
    tags: ['Ethical Hacking', 'Pen Testing', 'Network Security'],
     syllabus: [
        { title: 'Module 1: Introduction to Cyber Security', content: 'Understand the landscape of cyber threats and the principles of information security.' },
        { title: 'Module 2: Network & Application Security', content: 'Learn to secure networks and web applications from common attacks like SQL injection and XSS.' },
        { title: 'Module 3: Ethical Hacking & Penetration Testing', content: 'Gain practical experience in finding and exploiting vulnerabilities in a controlled environment.' },
        { title: 'Module 4: Cryptography & Incident Response', content: 'Explore encryption techniques and learn how to manage and respond to security breaches.' },
    ]
  },
  {
    id: 'course-3',
    title: 'AI and Machine Learning',
    category: 'AI & ML',
    description: 'Dive into the world of artificial intelligence and build intelligent models.',
    longDescription: 'Unlock the power of data with our AI and Machine Learning course. Starting from the basics of Python and statistics, you will progress to building and evaluating complex machine learning models. Topics include supervised and unsupervised learning, deep learning with neural networks, and natural language processing.',
    prising: 599,
    duration: '14 Weeks',
    rating: 4.7,
    startDate: '2024-11-01',
    instructorId: 'instr-3',
    image: findImage('course-ai-ml'),
    imageId: 'course-ai-ml',
    tags: ['Python', 'TensorFlow', 'Data Science'],
    syllabus: [
        { title: 'Module 1: Python for Data Science', content: 'Master libraries like NumPy, Pandas, and Matplotlib for data manipulation and visualization.' },
        { title: 'Module 2: Supervised & Unsupervised Learning', content: 'Learn about regression, classification, clustering, and dimensionality reduction algorithms.' },
        { title: 'Module 3: Deep Learning with TensorFlow', content: 'Build and train neural networks for tasks like image recognition and sequence modeling.' },
        { title: 'Module 4: Natural Language Processing (NLP)', content: 'Explore techniques to process and understand human language.' },
    ]
  },
  {
    id: 'course-4',
    title: 'Cloud Computing with AWS',
    category: 'Cloud Computing',
    description: 'Become proficient in cloud services and architecture with Amazon Web Services.',
    longDescription: 'This course is your path to becoming an AWS certified professional. We cover core AWS services, including EC2, S3, RDS, and Lambda. You will learn to design, deploy, and manage scalable, fault-tolerant, and highly available systems on the AWS cloud. The curriculum is aligned with the AWS Certified Solutions Architect exam.',
    prising: 450,
    duration: '10 Weeks',
    rating: 4.8,
    startDate: '2024-09-20',
    instructorId: 'instr-4',
    image: findImage('course-cloud-computing'),
    imageId: 'course-cloud-computing',
    tags: ['AWS', 'Cloud', 'DevOps'],
    syllabus: [
        { title: 'Module 1: Introduction to Cloud Computing & AWS', content: 'Understand the benefits of cloud computing and the AWS global infrastructure.' },
        { title: 'Module 2: Core AWS Services', content: 'Get hands-on experience with fundamental services for compute, storage, and networking.' },
        { title: 'Module 3: Designing Cloud Architecture', content: 'Learn best practices for building secure, scalable, and cost-effective solutions on AWS.' },
        { title: 'Module 4: Automation & Serverless', content: 'Explore Infrastructure as Code with CloudFormation and build serverless applications with Lambda and API Gateway.' },
    ]
  },
   {
    id: 'course-5',
    title: 'Data Science with Python',
    category: 'Data Science',
    description: 'Extract insights and knowledge from data using scientific methods and algorithms.',
    longDescription: 'This course provides a complete introduction to the field of data science. You will learn how to collect, clean, and analyze data, build predictive models, and communicate your findings effectively. The curriculum is hands-on, with projects that use real-world datasets.',
    prising: 550,
    duration: '12 Weeks',
    rating: 4.7,
    startDate: '2024-11-10',
    instructorId: 'instr-3',
    image: findImage('course-data-science'),
    imageId: 'course-data-science',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'Statistics'],
    syllabus: [
        { title: 'Module 1: Data Wrangling and Visualization', content: 'Learn to use Pandas for data manipulation and Matplotlib/Seaborn for creating insightful plots.' },
        { title: 'Module 2: Statistical Foundations', content: 'Cover key statistical concepts like probability, hypothesis testing, and regression.' },
        { title: 'Module 3: Machine Learning Modeling', content: 'Implement various machine learning algorithms using Scikit-learn to make predictions.' },
        { title: 'Module 4: Capstone Project', content: 'Apply your skills to a comprehensive data science project from start to finish.' },
    ]
  },
    {
    id: 'course-6',
    title: 'DevOps Engineering',
    category: 'DevOps',
    description: 'Automate software development and infrastructure management with DevOps practices.',
    longDescription: 'Bridge the gap between development and operations. This course covers the culture, tools, and practices of DevOps. You will learn about CI/CD pipelines, containerization with Docker, orchestration with Kubernetes, and infrastructure automation with tools like Ansible and Terraform.',
    prising: 650,
    duration: '11 Weeks',
    rating: 4.9,
    startDate: '2024-10-25',
    instructorId: 'instr-4',
    image: findImage('course-devops'),
    imageId: 'course-devops',
    tags: ['CI/CD', 'Docker', 'Kubernetes', 'Automation'],
    syllabus: [
        { title: 'Module 1: Introduction to DevOps', content: 'Understand the principles of DevOps and the value it brings to organizations.' },
        { title: 'Module 2: Continuous Integration/Continuous Delivery (CI/CD)', content: 'Build automated pipelines using tools like Jenkins or GitLab CI.' },
        { title: 'Module 3: Containerization with Docker & Kubernetes', content: 'Package applications in containers and manage them at scale.' },
        { title: 'Module 4: Infrastructure as Code (IaC)', content: 'Provision and manage infrastructure using code with Terraform and Ansible.' },
    ]
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Rise of Serverless: A Developer\'s Guide',
    excerpt: 'Serverless computing is changing the way we build applications. Discover the benefits, challenges, and key players in this exciting domain.',
    content: 'Serverless computing allows developers to build and run applications without thinking about servers. It offers automatic scaling, pay-per-use pricing, and reduced operational overhead. This article explores the fundamentals of serverless architecture, compares major providers like AWS Lambda and Google Cloud Functions, and provides a practical guide to building your first serverless application.',
    authorId: 'instr-4',
    image: findImage('blog-1'),
    imageId: 'blog-1',
    tags: ['Serverless', 'Cloud', 'DevOps'],
    publishedAt: '2024-09-01',
  },
  {
    id: 'blog-2',
    title: '5 Common Cyber Threats and How to Prevent Them',
    excerpt: 'In today\'s digital age, cybersecurity is paramount. Learn about the most common threats and how you can protect yourself and your organization.',
    content: 'From phishing scams to ransomware attacks, the landscape of cyber threats is constantly evolving. This post breaks down five of the most prevalent threats targeting individuals and businesses today. We will explain how they work and provide actionable steps and best practices to bolster your defenses and stay safe online.',
    authorId: 'instr-2',
    image: findImage('blog-2'),
    imageId: 'blog-2',
    tags: ['Cyber Security', 'Threats', 'Prevention'],
    publishedAt: '2024-08-22',
  },
  {
    id: 'blog-3',
    title: 'Why Learning a JavaScript Framework is Essential',
    excerpt: 'JavaScript is the language of the web, but modern development relies on frameworks. Here\'s why mastering a framework like React or Vue is crucial for your career.',
    content: 'While vanilla JavaScript is powerful, frameworks like React, Vue, and Angular provide structure, efficiency, and scalability for large applications. This article discusses the role of frameworks in modern web development, compares the most popular options, and explains how learning one can significantly boost your productivity and career prospects.',
    authorId: 'instr-1',
    image: findImage('blog-3'),
    imageId: 'blog-3',
    tags: ['JavaScript', 'React', 'WebDev', 'Career'],
    publishedAt: '2024-08-15',
  },
];

export const testimonials: Testimonial[] = [
  { id: 'test-1', name: 'Alex Johnson', role: 'Software Engineer at Google', text: 'VSoft\'s Full Stack course was a game-changer for my career. The hands-on projects and expert instructors gave me the confidence to ace my interviews.', photoUrl: findImage('testimonial-1'), imageId: 'testimonial-1', rating: 5 },
  { id: 'test-2', name: 'Samantha Lee', role: 'Security Analyst at Microsoft', text: 'The Cyber Security program is top-notch. I went from a beginner to a confident security professional, and the certification was a huge plus.', photoUrl: findImage('testimonial-2'), imageId: 'testimonial-2', rating: 5 },
  { id: 'test-3', name: 'David Chen', role: 'Data Scientist at Amazon', text: 'I highly recommend the AI & ML course. The curriculum is relevant, and the instructors are incredibly knowledgeable and supportive.', photoUrl: findImage('testimonial-3'), imageId: 'testimonial-3', rating: 5 },
];

export const banners: Banner[] = [
  { id: 'banner-1', headline: 'Launch Your Tech Career', subheading: 'Explore our industry-leading courses and start your journey today.', link: '/courses', imageUrl: findImage('hero-1') },
  { id: 'banner-2', headline: 'Become a Cyber Security Expert', subheading: 'Enroll in our advanced program and learn to defend against digital threats.', link: '/courses/course-2', imageUrl: findImage('hero-2') },
  { id: 'banner-3', headline: 'Join the AI Revolution', subheading: 'Master Machine Learning with our hands-on, project-based curriculum.', link: '/courses/course-3', imageUrl: findImage('hero-3') },
];

export const getCourseById = (id: string) => courses.find(c => c.id === id);
export const getInstructorById = (id: string) => instructors.find(i => i.id === id);
export const getBlogById = (id: string) => blogPosts.find(b => b.id === id);

export const getFullCourseDetails = (courseId: string) => {
    const course = getCourseById(courseId);
    if (!course) return null;

    const instructor = getInstructorById(course.instructorId);
    const imageUrl = findImage(course.imageId);
    const imageHint = findImageHint(course.imageId);
    const instructorImageUrl = instructor ? findImage(instructor.imageId) : '';
    const instructorImageHint = instructor ? findImageHint(instructor.imageId) : '';

    return {
        ...course,
        imageUrl,
        imageHint,
        instructor: instructor ? {
            ...instructor,
            imageUrl: instructorImageUrl,
            imageHint: instructorImageHint,
        } : undefined
    }
}

export const getFullBlogDetails = (blogId: string) => {
    const post = getBlogById(blogId);
    if (!post) return null;

    const instructor = getInstructorById(post.authorId);
    const imageUrl = findImage(post.imageId);
    const imageHint = findImageHint(post.imageId);
    const authorImage = instructor ? PlaceHolderImages.find((img) => img.id === instructor.imageId) : null;


    return {
        ...post,
        imageUrl,
        imageHint,
        author: instructor,
        authorImage,
    }
}

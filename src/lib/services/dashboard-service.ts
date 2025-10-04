import { 
  collection, 
  doc, 
  query, 
  where, 
  orderBy, 
  limit,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  Timestamp
} from 'firebase/firestore';
import { Course, Instructor, BlogPost, Testimonial, Banner, User, Mission, TeamMember, JourneyMilestone } from '@/lib/types';
import { Enquiry } from '@/lib/types/enquiry';

export class DashboardService {
  constructor(private firestore: any) {}

  // ===== COURSES =====
  async getCourses(): Promise<Course[]> {
    const coursesRef = collection(this.firestore, 'courses');
    const q = query(coursesRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
  }

  async getCourseById(id: string): Promise<Course | null> {
    const courseRef = doc(this.firestore, 'courses', id);
    const snapshot = await getDocs(collection(this.firestore, 'courses'));
    const courseDoc = snapshot.docs.find(doc => doc.id === id);
    return courseDoc ? { id: courseDoc.id, ...courseDoc.data() } as Course : null;
  }

  async createCourse(courseData: Omit<Course, 'id'>): Promise<string> {
    const coursesRef = collection(this.firestore, 'courses');
    const docRef = await addDoc(coursesRef, {
      ...courseData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateCourse(id: string, courseData: Partial<Course>): Promise<void> {
    const courseRef = doc(this.firestore, 'courses', id);
    await updateDoc(courseRef, {
      ...courseData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteCourse(id: string): Promise<void> {
    const courseRef = doc(this.firestore, 'courses', id);
    await deleteDoc(courseRef);
  }

  // ===== INSTRUCTORS =====
  async getInstructors(): Promise<Instructor[]> {
    const instructorsRef = collection(this.firestore, 'instructors');
    const q = query(instructorsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Instructor));
  }

  async getInstructorById(id: string): Promise<Instructor | null> {
    const instructorsRef = collection(this.firestore, 'instructors');
    const snapshot = await getDocs(instructorsRef);
    const instructorDoc = snapshot.docs.find(doc => doc.id === id);
    return instructorDoc ? { id: instructorDoc.id, ...instructorDoc.data() } as Instructor : null;
  }

  async createInstructor(instructorData: Omit<Instructor, 'id'>): Promise<string> {
    const instructorsRef = collection(this.firestore, 'instructors');
    const docRef = await addDoc(instructorsRef, {
      ...instructorData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateInstructor(id: string, instructorData: Partial<Instructor>): Promise<void> {
    const instructorRef = doc(this.firestore, 'instructors', id);
    await updateDoc(instructorRef, {
      ...instructorData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteInstructor(id: string): Promise<void> {
    const instructorRef = doc(this.firestore, 'instructors', id);
    await deleteDoc(instructorRef);
  }

  // ===== BLOG POSTS =====
  async getBlogPosts(): Promise<BlogPost[]> {
    const blogPostsRef = collection(this.firestore, 'blog_posts');
    const q = query(blogPostsRef, orderBy('publishedAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
  }

  async getBlogPostById(id: string): Promise<BlogPost | null> {
    const blogPostsRef = collection(this.firestore, 'blog_posts');
    const snapshot = await getDocs(blogPostsRef);
    const blogPostDoc = snapshot.docs.find(doc => doc.id === id);
    return blogPostDoc ? { id: blogPostDoc.id, ...blogPostDoc.data() } as BlogPost : null;
  }

  async createBlogPost(blogPostData: Omit<BlogPost, 'id'>): Promise<string> {
    const blogPostsRef = collection(this.firestore, 'blog_posts');
    const docRef = await addDoc(blogPostsRef, {
      ...blogPostData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateBlogPost(id: string, blogPostData: Partial<BlogPost>): Promise<void> {
    const blogPostRef = doc(this.firestore, 'blog_posts', id);
    await updateDoc(blogPostRef, {
      ...blogPostData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteBlogPost(id: string): Promise<void> {
    const blogPostRef = doc(this.firestore, 'blog_posts', id);
    await deleteDoc(blogPostRef);
  }

  // ===== TESTIMONIALS =====
  async getTestimonials(): Promise<Testimonial[]> {
    const testimonialsRef = collection(this.firestore, 'testimonials');
    const q = query(testimonialsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Testimonial));
  }

  async createTestimonial(testimonialData: Omit<Testimonial, 'id'>): Promise<string> {
    const testimonialsRef = collection(this.firestore, 'testimonials');
    const docRef = await addDoc(testimonialsRef, {
      ...testimonialData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateTestimonial(id: string, testimonialData: Partial<Testimonial>): Promise<void> {
    const testimonialRef = doc(this.firestore, 'testimonials', id);
    await updateDoc(testimonialRef, {
      ...testimonialData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteTestimonial(id: string): Promise<void> {
    const testimonialRef = doc(this.firestore, 'testimonials', id);
    await deleteDoc(testimonialRef);
  }

  // ===== ENQUIRIES =====
  async getEnquiries(): Promise<Enquiry[]> {
    const enquiriesRef = collection(this.firestore, 'enquiries');
    const q = query(enquiriesRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        ...data,
        createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
        updatedAt: data.updatedAt?.toDate?.()?.toISOString() || new Date().toISOString(),
      } as Enquiry;
    });
  }

  async createEnquiry(enquiryData: Omit<Enquiry, 'id'>): Promise<string> {
    const enquiriesRef = collection(this.firestore, 'enquiries');
    const now = Timestamp.now();
    const docRef = await addDoc(enquiriesRef, {
      ...enquiryData,
      createdAt: now,
      updatedAt: now,
    });
    return docRef.id;
  }

  async updateEnquiry(id: string, enquiryData: Partial<Enquiry>): Promise<void> {
    const enquiryRef = doc(this.firestore, 'enquiries', id);
    await updateDoc(enquiryRef, {
      ...enquiryData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteEnquiry(id: string): Promise<void> {
    const enquiryRef = doc(this.firestore, 'enquiries', id);
    await deleteDoc(enquiryRef);
  }

  // ===== BANNERS =====
  async getBanners(): Promise<Banner[]> {
    const bannersRef = collection(this.firestore, 'banners');
    const q = query(bannersRef, orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Banner));
  }

  async createBanner(bannerData: Omit<Banner, 'id'>): Promise<string> {
    const bannersRef = collection(this.firestore, 'banners');
    const docRef = await addDoc(bannersRef, {
      ...bannerData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateBanner(id: string, bannerData: Partial<Banner>): Promise<void> {
    const bannerRef = doc(this.firestore, 'banners', id);
    await updateDoc(bannerRef, {
      ...bannerData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteBanner(id: string): Promise<void> {
    const bannerRef = doc(this.firestore, 'banners', id);
    await deleteDoc(bannerRef);
  }

  // ===== USERS =====
  async getUsers(): Promise<User[]> {
    const usersRef = collection(this.firestore, 'users');
    const q = query(usersRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
  }

  async getUsersByRole(role: 'admin' | 'instructor' | 'student'): Promise<User[]> {
    const usersRef = collection(this.firestore, 'users');
    const q = query(usersRef, where('role', '==', role), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
  }

  // ===== MISSIONS =====
  async getMissions(): Promise<Mission[]> {
    const missionsRef = collection(this.firestore, 'missions');
    const q = query(missionsRef, orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Mission));
  }

  async createMission(missionData: Omit<Mission, 'id'>): Promise<string> {
    const missionsRef = collection(this.firestore, 'missions');
    const docRef = await addDoc(missionsRef, {
      ...missionData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateMission(id: string, missionData: Partial<Mission>): Promise<void> {
    const missionRef = doc(this.firestore, 'missions', id);
    await updateDoc(missionRef, {
      ...missionData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteMission(id: string): Promise<void> {
    const missionRef = doc(this.firestore, 'missions', id);
    await deleteDoc(missionRef);
  }

  // ===== TEAM MEMBERS =====
  async getTeamMembers(): Promise<TeamMember[]> {
    const teamMembersRef = collection(this.firestore, 'team_members');
    const q = query(teamMembersRef, orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TeamMember));
  }

  async createTeamMember(teamMemberData: Omit<TeamMember, 'id'>): Promise<string> {
    const teamMembersRef = collection(this.firestore, 'team_members');
    const docRef = await addDoc(teamMembersRef, {
      ...teamMemberData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateTeamMember(id: string, teamMemberData: Partial<TeamMember>): Promise<void> {
    const teamMemberRef = doc(this.firestore, 'team_members', id);
    await updateDoc(teamMemberRef, {
      ...teamMemberData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteTeamMember(id: string): Promise<void> {
    const teamMemberRef = doc(this.firestore, 'team_members', id);
    await deleteDoc(teamMemberRef);
  }

  // ===== JOURNEY MILESTONES =====
  async getJourneyMilestones(): Promise<JourneyMilestone[]> {
    const journeyMilestonesRef = collection(this.firestore, 'journey_milestones');
    const q = query(journeyMilestonesRef, orderBy('order', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as JourneyMilestone));
  }

  async createJourneyMilestone(journeyMilestoneData: Omit<JourneyMilestone, 'id'>): Promise<string> {
    const journeyMilestonesRef = collection(this.firestore, 'journey_milestones');
    const docRef = await addDoc(journeyMilestonesRef, {
      ...journeyMilestoneData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return docRef.id;
  }

  async updateJourneyMilestone(id: string, journeyMilestoneData: Partial<JourneyMilestone>): Promise<void> {
    const journeyMilestoneRef = doc(this.firestore, 'journey_milestones', id);
    await updateDoc(journeyMilestoneRef, {
      ...journeyMilestoneData,
      updatedAt: Timestamp.now(),
    });
  }

  async deleteJourneyMilestone(id: string): Promise<void> {
    const journeyMilestoneRef = doc(this.firestore, 'journey_milestones', id);
    await deleteDoc(journeyMilestoneRef);
  }

  // ===== DASHBOARD STATS =====
  async getDashboardStats() {
    const [courses, instructors, blogPosts, testimonials, enquiries, banners, users] = await Promise.all([
      this.getCourses(),
      this.getInstructors(),
      this.getBlogPosts(),
      this.getTestimonials(),
      this.getEnquiries(),
      this.getBanners(),
      this.getUsers()
    ]);

    return {
      courses: courses.length,
      instructors: instructors.length,
      blogPosts: blogPosts.length,
      testimonials: testimonials.length,
      enquiries: enquiries.length,
      banners: banners.length,
      users: users.length,
      students: users.filter(u => u.role === 'student').length,
      admins: users.filter(u => u.role === 'admin').length,
      instructorUsers: users.filter(u => u.role === 'instructor').length,
    };
  }

  // ===== INSTRUCTOR SPECIFIC =====
  async getInstructorCourses(instructorId: string): Promise<Course[]> {
    const coursesRef = collection(this.firestore, 'courses');
    const q = query(coursesRef, where('instructorId', '==', instructorId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
  }

  async getInstructorStats(instructorId: string) {
    const [courses, allUsers] = await Promise.all([
      this.getInstructorCourses(instructorId),
      this.getUsers()
    ]);

    const totalStudents = allUsers.filter(u => u.role === 'student').length;
    const enrolledStudents = courses.reduce((sum, course) => sum + (course.enrolledStudents || 0), 0);
    const averageRating = courses.length > 0 
      ? courses.reduce((sum, course) => sum + (course.rating || 0), 0) / courses.length 
      : 0;

    return {
      totalCourses: courses.length,
      totalStudents: enrolledStudents,
      averageRating: Math.round(averageRating * 10) / 10,
      publishedCourses: courses.filter(c => c.isPublished).length,
      draftCourses: courses.filter(c => !c.isPublished).length,
    };
  }

  // ===== STUDENT SPECIFIC =====
  async getStudentEnrollments(studentId: string) {
    const enrollmentsRef = collection(this.firestore, 'enrollments');
    const q = query(enrollmentsRef, where('userId', '==', studentId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  async getStudentStats(studentId: string) {
    const [enrollments, allCourses] = await Promise.all([
      this.getStudentEnrollments(studentId),
      this.getCourses()
    ]);

    const enrolledCourseIds = enrollments.map(e => e.courseId);
    const enrolledCourses = allCourses.filter(course => enrolledCourseIds.includes(course.id));
    const completedCourses = enrollments.filter(e => e.status === 'completed').length;
    const inProgressCourses = enrollments.filter(e => e.status === 'in_progress').length;

    return {
      enrolledCourses: enrolledCourses.length,
      completedCourses,
      inProgressCourses,
      totalStudyHours: enrollments.reduce((sum, e) => sum + (e.studyHours || 0), 0),
      certificates: completedCourses,
    };
  }
}

export function createDashboardService(firestore: any) {
  return new DashboardService(firestore);
}

import { useState, useEffect } from 'react';
import { useFirestore } from '@/firebase';
import { createDashboardService } from '@/lib/services/dashboard-service';
import { useToast } from '@/hooks/use-toast';

export function useDashboard() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [service, setService] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (firestore) {
      setService(createDashboardService(firestore));
      setLoading(false);
    }
  }, [firestore]);

  const handleError = (error: any, operation: string) => {
    console.error(`${operation} error:`, error);
    const errorMessage = error.message || `Failed to ${operation}`;
    setError(errorMessage);
    toast({
      title: 'Error',
      description: errorMessage,
      variant: 'destructive',
    });
  };

  const handleSuccess = (message: string) => {
    toast({
      title: 'Success',
      description: message,
    });
  };

  // ===== COURSES =====
  const getCourses = async () => {
    if (!service) return [];
    try {
      return await service.getCourses();
    } catch (error) {
      handleError(error, 'fetch courses');
      return [];
    }
  };

  const createCourse = async (courseData: any) => {
    if (!service) return null;
    try {
      const id = await service.createCourse(courseData);
      handleSuccess('Course created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create course');
      return null;
    }
  };

  const updateCourse = async (id: string, courseData: any) => {
    if (!service) return false;
    try {
      await service.updateCourse(id, courseData);
      handleSuccess('Course updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update course');
      return false;
    }
  };

  const deleteCourse = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteCourse(id);
      handleSuccess('Course deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete course');
      return false;
    }
  };

  // ===== INSTRUCTORS =====
  const getInstructors = async () => {
    if (!service) return [];
    try {
      return await service.getInstructors();
    } catch (error) {
      handleError(error, 'fetch instructors');
      return [];
    }
  };

  const createInstructor = async (instructorData: any) => {
    if (!service) return null;
    try {
      const id = await service.createInstructor(instructorData);
      handleSuccess('Instructor created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create instructor');
      return null;
    }
  };

  const updateInstructor = async (id: string, instructorData: any) => {
    if (!service) return false;
    try {
      await service.updateInstructor(id, instructorData);
      handleSuccess('Instructor updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update instructor');
      return false;
    }
  };

  const deleteInstructor = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteInstructor(id);
      handleSuccess('Instructor deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete instructor');
      return false;
    }
  };

  // ===== BLOG POSTS =====
  const getBlogPosts = async () => {
    if (!service) return [];
    try {
      return await service.getBlogPosts();
    } catch (error) {
      handleError(error, 'fetch blog posts');
      return [];
    }
  };

  const createBlogPost = async (blogPostData: any) => {
    if (!service) return null;
    try {
      const id = await service.createBlogPost(blogPostData);
      handleSuccess('Blog post created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create blog post');
      return null;
    }
  };

  const updateBlogPost = async (id: string, blogPostData: any) => {
    if (!service) return false;
    try {
      await service.updateBlogPost(id, blogPostData);
      handleSuccess('Blog post updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update blog post');
      return false;
    }
  };

  const deleteBlogPost = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteBlogPost(id);
      handleSuccess('Blog post deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete blog post');
      return false;
    }
  };

  // ===== TESTIMONIALS =====
  const getTestimonials = async () => {
    if (!service) return [];
    try {
      return await service.getTestimonials();
    } catch (error) {
      handleError(error, 'fetch testimonials');
      return [];
    }
  };

  const createTestimonial = async (testimonialData: any) => {
    if (!service) return null;
    try {
      const id = await service.createTestimonial(testimonialData);
      handleSuccess('Testimonial created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create testimonial');
      return null;
    }
  };

  const updateTestimonial = async (id: string, testimonialData: any) => {
    if (!service) return false;
    try {
      await service.updateTestimonial(id, testimonialData);
      handleSuccess('Testimonial updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update testimonial');
      return false;
    }
  };

  const deleteTestimonial = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteTestimonial(id);
      handleSuccess('Testimonial deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete testimonial');
      return false;
    }
  };

  // ===== ENQUIRIES =====
  const getEnquiries = async () => {
    if (!service) return [];
    try {
      return await service.getEnquiries();
    } catch (error) {
      handleError(error, 'fetch enquiries');
      return [];
    }
  };

  const createEnquiry = async (enquiryData: any) => {
    if (!service) return null;
    try {
      const id = await service.createEnquiry(enquiryData);
      handleSuccess('Enquiry created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create enquiry');
      return null;
    }
  };

  const updateEnquiry = async (id: string, enquiryData: any) => {
    if (!service) return false;
    try {
      await service.updateEnquiry(id, enquiryData);
      handleSuccess('Enquiry updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update enquiry');
      return false;
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteEnquiry(id);
      handleSuccess('Enquiry deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete enquiry');
      return false;
    }
  };

  // ===== BANNERS =====
  const getBanners = async () => {
    if (!service) return [];
    try {
      return await service.getBanners();
    } catch (error) {
      handleError(error, 'fetch banners');
      return [];
    }
  };

  const createBanner = async (bannerData: any) => {
    if (!service) return null;
    try {
      const id = await service.createBanner(bannerData);
      handleSuccess('Banner created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create banner');
      return null;
    }
  };

  const updateBanner = async (id: string, bannerData: any) => {
    if (!service) return false;
    try {
      await service.updateBanner(id, bannerData);
      handleSuccess('Banner updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update banner');
      return false;
    }
  };

  const deleteBanner = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteBanner(id);
      handleSuccess('Banner deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete banner');
      return false;
    }
  };

  // ===== USERS =====
  const getUsers = async () => {
    if (!service) return [];
    try {
      return await service.getUsers();
    } catch (error) {
      handleError(error, 'fetch users');
      return [];
    }
  };

  const getUsersByRole = async (role: 'admin' | 'instructor' | 'student') => {
    if (!service) return [];
    try {
      return await service.getUsersByRole(role);
    } catch (error) {
      handleError(error, 'fetch users by role');
      return [];
    }
  };

  // ===== MISSIONS =====
  const getMissions = async () => {
    if (!service) return [];
    try {
      return await service.getMissions();
    } catch (error) {
      handleError(error, 'fetch missions');
      return [];
    }
  };

  const createMission = async (missionData: any) => {
    if (!service) return null;
    try {
      const id = await service.createMission(missionData);
      handleSuccess('Mission created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create mission');
      return null;
    }
  };

  const updateMission = async (id: string, missionData: any) => {
    if (!service) return false;
    try {
      await service.updateMission(id, missionData);
      handleSuccess('Mission updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update mission');
      return false;
    }
  };

  const deleteMission = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteMission(id);
      handleSuccess('Mission deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete mission');
      return false;
    }
  };

  // ===== TEAM MEMBERS =====
  const getTeamMembers = async () => {
    if (!service) return [];
    try {
      return await service.getTeamMembers();
    } catch (error) {
      handleError(error, 'fetch team members');
      return [];
    }
  };

  const createTeamMember = async (teamMemberData: any) => {
    if (!service) return null;
    try {
      const id = await service.createTeamMember(teamMemberData);
      handleSuccess('Team member created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create team member');
      return null;
    }
  };

  const updateTeamMember = async (id: string, teamMemberData: any) => {
    if (!service) return false;
    try {
      await service.updateTeamMember(id, teamMemberData);
      handleSuccess('Team member updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update team member');
      return false;
    }
  };

  const deleteTeamMember = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteTeamMember(id);
      handleSuccess('Team member deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete team member');
      return false;
    }
  };

  // ===== JOURNEY MILESTONES =====
  const getJourneyMilestones = async () => {
    if (!service) return [];
    try {
      return await service.getJourneyMilestones();
    } catch (error) {
      handleError(error, 'fetch journey milestones');
      return [];
    }
  };

  const createJourneyMilestone = async (journeyMilestoneData: any) => {
    if (!service) return null;
    try {
      const id = await service.createJourneyMilestone(journeyMilestoneData);
      handleSuccess('Journey milestone created successfully');
      return id;
    } catch (error) {
      handleError(error, 'create journey milestone');
      return null;
    }
  };

  const updateJourneyMilestone = async (id: string, journeyMilestoneData: any) => {
    if (!service) return false;
    try {
      await service.updateJourneyMilestone(id, journeyMilestoneData);
      handleSuccess('Journey milestone updated successfully');
      return true;
    } catch (error) {
      handleError(error, 'update journey milestone');
      return false;
    }
  };

  const deleteJourneyMilestone = async (id: string) => {
    if (!service) return false;
    try {
      await service.deleteJourneyMilestone(id);
      handleSuccess('Journey milestone deleted successfully');
      return true;
    } catch (error) {
      handleError(error, 'delete journey milestone');
      return false;
    }
  };

  // ===== DASHBOARD STATS =====
  const getDashboardStats = async () => {
    if (!service) return null;
    try {
      return await service.getDashboardStats();
    } catch (error) {
      handleError(error, 'fetch dashboard stats');
      return null;
    }
  };

  // ===== INSTRUCTOR SPECIFIC =====
  const getInstructorCourses = async (instructorId: string) => {
    if (!service) return [];
    try {
      return await service.getInstructorCourses(instructorId);
    } catch (error) {
      handleError(error, 'fetch instructor courses');
      return [];
    }
  };

  const getInstructorStats = async (instructorId: string) => {
    if (!service) return null;
    try {
      return await service.getInstructorStats(instructorId);
    } catch (error) {
      handleError(error, 'fetch instructor stats');
      return null;
    }
  };

  // ===== STUDENT SPECIFIC =====
  const getStudentEnrollments = async (studentId: string) => {
    if (!service) return [];
    try {
      return await service.getStudentEnrollments(studentId);
    } catch (error) {
      handleError(error, 'fetch student enrollments');
      return [];
    }
  };

  const getStudentStats = async (studentId: string) => {
    if (!service) return null;
    try {
      return await service.getStudentStats(studentId);
    } catch (error) {
      handleError(error, 'fetch student stats');
      return null;
    }
  };

  return {
    loading,
    error,
    // Courses
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse,
    // Instructors
    getInstructors,
    createInstructor,
    updateInstructor,
    deleteInstructor,
    // Blog Posts
    getBlogPosts,
    createBlogPost,
    updateBlogPost,
    deleteBlogPost,
    // Testimonials
    getTestimonials,
    createTestimonial,
    updateTestimonial,
    deleteTestimonial,
    // Enquiries
    getEnquiries,
    createEnquiry,
    updateEnquiry,
    deleteEnquiry,
    // Banners
    getBanners,
    createBanner,
    updateBanner,
    deleteBanner,
    // Users
    getUsers,
    getUsersByRole,
    // Missions
    getMissions,
    createMission,
    updateMission,
    deleteMission,
    // Team Members
    getTeamMembers,
    createTeamMember,
    updateTeamMember,
    deleteTeamMember,
    // Journey Milestones
    getJourneyMilestones,
    createJourneyMilestone,
    updateJourneyMilestone,
    deleteJourneyMilestone,
    // Dashboard Stats
    getDashboardStats,
    // Instructor Specific
    getInstructorCourses,
    getInstructorStats,
    // Student Specific
    getStudentEnrollments,
    getStudentStats,
  };
}

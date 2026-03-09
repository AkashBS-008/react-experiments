// Contact Form Service
export const contactService = {
  validateForm: (formData) => {
    if (!formData.name.trim()) return { valid: false, error: 'Name is required' };
    if (!formData.email.trim()) return { valid: false, error: 'Email is required' };
    if (!formData.subject.trim()) return { valid: false, error: 'Subject is required' };
    if (!formData.message.trim()) return { valid: false, error: 'Message is required' };
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      return { valid: false, error: 'Invalid email' };
    }
    
    return { valid: true };
  },

  submitForm: (formData) => {
    const validation = contactService.validateForm(formData);
    if (!validation.valid) return validation;
    
    console.log('Form submitted:', formData);
    return { valid: true, success: true };
  }
};

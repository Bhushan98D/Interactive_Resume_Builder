// Resume Builder JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize elements
    const form = document.getElementById('resumeForm');
    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const profileSummaryInput = document.getElementById('profileSummary');
    const newSkillInput = document.getElementById('newSkill');
    const addSkillBtn = document.getElementById('addSkillBtn');
    const addEducationBtn = document.getElementById('addEducationBtn');
    const addExperienceBtn = document.getElementById('addExperienceBtn');
    const clearFormBtn = document.getElementById('clearFormBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    
    // Preview elements
    const previewName = document.getElementById('previewName');
    const previewContact = document.getElementById('previewContact');
    const previewSummary = document.getElementById('previewSummary');
    const previewSkills = document.getElementById('previewSkills');
    const previewEducation = document.getElementById('previewEducation');
    const previewExperience = document.getElementById('previewExperience');
    
    // Progress elements
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    
    // Bind events
    fullNameInput.addEventListener('input', updatePreview);
    emailInput.addEventListener('input', updatePreview);
    phoneInput.addEventListener('input', updatePreview);
    profileSummaryInput.addEventListener('input', updatePreview);
    
    addSkillBtn.addEventListener('click', addSkill);
    addEducationBtn.addEventListener('click', addEducation);
    addExperienceBtn.addEventListener('click', addExperience);
    clearFormBtn.addEventListener('click', clearForm);
    downloadBtn.addEventListener('click', downloadPDF);
    
    // Skills management
    document.querySelector('.skills-container').addEventListener('click', function(e) {
        if (e.target.classList.contains('remove-skill')) {
            e.target.parentElement.remove();
            updatePreview();
        }
    });
    
    // Dynamic form updates
    document.getElementById('educationContainer').addEventListener('input', updatePreview);
    document.getElementById('experienceContainer').addEventListener('input', updatePreview);
    
    function updatePreview() {
        // Update basic info
        previewName.textContent = fullNameInput.value || 'Your Name';
        previewSummary.textContent = profileSummaryInput.value || 'Experienced professional with a passion for innovation and problem-solving.';
        
        // Update contact
        const email = emailInput.value || 'your.email@example.com';
        const phone = phoneInput.value || '+1 (555) 123-4567';
        previewContact.innerHTML = `
            <p><i class="fas fa-envelope"></i> ${email}</p>
            <p><i class="fas fa-phone"></i> ${phone}</p>
        `;
        
        // Update skills
        const skillTags = document.querySelectorAll('.skill-tag');
        const skills = Array.from(skillTags).map(tag => tag.dataset.skill);
        previewSkills.innerHTML = skills.map(skill => 
            `<span class="skill-chip">${skill}</span>`
        ).join('');
        
        // Update education
        updateEducationPreview();
        
        // Update experience
        updateExperiencePreview();
        
        // Update progress
        updateProgress();
    }
    
    function updateEducationPreview() {
        const educationItems = document.querySelectorAll('.education-item');
        let html = '';
        
        educationItems.forEach(item => {
            const degree = item.querySelector('.degree').value || 'Degree';
            const field = item.querySelector('.field').value || 'Field of Study';
            const institution = item.querySelector('.institution').value || 'Institution';
            const graduationYear = item.querySelector('.graduationYear').value || 'Year';
            const gpa = item.querySelector('.gpa').value;
            
            if (degree && field && institution && graduationYear) {
                html += `
                    <div class="education-preview">
                        <h4>${degree} in ${field}</h4>
                        <p class="institution">${institution}</p>
                        <p class="graduation">Graduated: ${graduationYear}</p>
                        ${gpa ? `<p class="gpa">GPA: ${gpa}</p>` : ''}
                    </div>
                `;
            }
        });
        
        if (!html) {
            html = `
                <div class="education-preview">
                    <h4>Bachelor of Science in Computer Science</h4>
                    <p class="institution">University Name</p>
                    <p class="graduation">Graduated: 2024</p>
                </div>
            `;
        }
        
        previewEducation.innerHTML = html;
    }
    
    function updateExperiencePreview() {
        const experienceItems = document.querySelectorAll('.experience-item');
        let html = '';
        
        experienceItems.forEach(item => {
            const jobTitle = item.querySelector('.jobTitle').value || 'Job Title';
            const company = item.querySelector('.company').value || 'Company';
            const startDate = item.querySelector('.startDate').value || '';
            const endDate = item.querySelector('.endDate').value || '';
            const description = item.querySelector('.description').value || 'Description of responsibilities and achievements.';
            
            if (jobTitle && company && startDate) {
                const start = new Date(startDate).getFullYear();
                const end = endDate ? new Date(endDate).getFullYear() : 'Present';
                const duration = `${start} - ${end}`;
                
                html += `
                    <div class="experience-preview">
                        <h4>${jobTitle}</h4>
                        <p class="company">${company}</p>
                        <p class="duration">${duration}</p>
                        <p class="description">${description}</p>
                    </div>
                `;
            }
        });
        
        if (!html) {
            html = `
                <div class="experience-preview">
                    <h4>Software Engineer</h4>
                    <p class="company">Tech Company</p>
                    <p class="duration">2023 - Present</p>
                    <p class="description">Developed and maintained web applications using modern technologies.</p>
                </div>
            `;
        }
        
        previewExperience.innerHTML = html;
    }
    
    function addSkill() {
        const skillName = newSkillInput.value.trim();
        if (!skillName) return;
        
        const existingSkills = Array.from(document.querySelectorAll('.skill-tag'))
            .map(tag => tag.dataset.skill.toLowerCase());
        
        if (existingSkills.includes(skillName.toLowerCase())) {
            alert('Skill already exists!');
            return;
        }
        
        const skillTag = document.createElement('div');
        skillTag.className = 'skill-tag';
        skillTag.dataset.skill = skillName;
        skillTag.innerHTML = `
            <span>${skillName}</span>
            <i class="fas fa-times remove-skill"></i>
        `;
        
        document.querySelector('.skills-container').appendChild(skillTag);
        newSkillInput.value = '';
        updatePreview();
    }
    
    function addEducation() {
        const educationItem = document.createElement('div');
        educationItem.className = 'education-item';
        educationItem.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>Degree</label>
                    <input type="text" class="degree" placeholder="e.g., Bachelor of Science">
                </div>
                <div class="form-group">
                    <label>Field of Study</label>
                    <input type="text" class="field" placeholder="e.g., Computer Science">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Institution</label>
                    <input type="text" class="institution" placeholder="e.g., University Name">
                </div>
                <div class="form-group">
                    <label>Graduation Year</label>
                    <input type="number" class="graduationYear" placeholder="2024">
                </div>
            </div>
            <div class="form-group">
                <label>GPA (Optional)</label>
                <input type="text" class="gpa" placeholder="e.g., 3.8/4.0">
            </div>
            <button type="button" class="btn-secondary remove-item-btn" onclick="this.parentElement.remove(); updatePreview();">
                <i class="fas fa-trash"></i> Remove
            </button>
        `;
        
        document.getElementById('educationContainer').appendChild(educationItem);
        updatePreview();
    }
    
    function addExperience() {
        const experienceItem = document.createElement('div');
        experienceItem.className = 'experience-item';
        experienceItem.innerHTML = `
            <div class="form-row">
                <div class="form-group">
                    <label>Job Title</label>
                    <input type="text" class="jobTitle" placeholder="e.g., Software Engineer">
                </div>
                <div class="form-group">
                    <label>Company</label>
                    <input type="text" class="company" placeholder="e.g., Tech Company">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Start Date</label>
                    <input type="month" class="startDate">
                </div>
                <div class="form-group">
                    <label>End Date</label>
                    <input type="month" class="endDate">
                </div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <textarea class="description" rows="3" placeholder="Describe your responsibilities and achievements..."></textarea>
            </div>
            <button type="button" class="btn-secondary remove-item-btn" onclick="this.parentElement.remove(); updatePreview();">
                <i class="fas fa-trash"></i> Remove
            </button>
        `;
        
        document.getElementById('experienceContainer').appendChild(experienceItem);
        updatePreview();
    }
    
    function clearForm() {
        if (confirm('Are you sure you want to clear all form data?')) {
            form.reset();
            updatePreview();
        }
    }
    
    function updateProgress() {
        const requiredFields = [fullNameInput, emailInput, profileSummaryInput];
        const totalFields = requiredFields.length;
        let completedFields = 0;
        
        requiredFields.forEach(field => {
            if (field.value.trim()) completedFields++;
        });
        
        const percentage = Math.round((completedFields / totalFields) * 100);
        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `${percentage}% Complete`;
        
        if (percentage < 33) {
            progressFill.style.background = 'linear-gradient(90deg, #e74c3c, #c0392b)';
        } else if (percentage < 66) {
            progressFill.style.background = 'linear-gradient(90deg, #f39c12, #e67e22)';
        } else {
            progressFill.style.background = 'linear-gradient(90deg, #4CAF50, #45a049)';
        }
    }
    
    async function downloadPDF() {
        try {
            // Show loading state
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating PDF...';
            downloadBtn.disabled = true;
            
            // Create a new window for PDF generation
            const printWindow = window.open('', '_blank', 'width=800,height=600');
            
            // Get all the form data
            const name = fullNameInput.value || 'Your Name';
            const email = emailInput.value || 'your.email@example.com';
            const phone = phoneInput.value || '+1 (555) 123-4567';
            const summary = profileSummaryInput.value || 'Experienced professional with a passion for innovation and problem-solving.';
            
            // Get skills
            const skillTags = document.querySelectorAll('.skill-tag');
            const skills = Array.from(skillTags).map(tag => tag.dataset.skill);
            
            // Get education
            const educationItems = document.querySelectorAll('.education-item');
            let educationHtml = '';
            educationItems.forEach(item => {
                const degree = item.querySelector('.degree').value || 'Degree';
                const field = item.querySelector('.field').value || 'Field of Study';
                const institution = item.querySelector('.institution').value || 'Institution';
                const graduationYear = item.querySelector('.graduationYear').value || 'Year';
                const gpa = item.querySelector('.gpa').value;
                
                if (degree && field && institution && graduationYear) {
                    educationHtml += `
                        <div style="margin-bottom: 15px; padding: 10px; background: #f9f9f9; border-left: 3px solid #667eea;">
                            <h4 style="color: #000; font-size: 14px; margin-bottom: 6px; font-weight: bold;">${degree} in ${field}</h4>
                            <p style="color: #333; font-weight: 500; margin-bottom: 4px; font-size: 12px;">${institution}</p>
                            <p style="color: #333; font-size: 11px; margin-bottom: 6px;">Graduated: ${graduationYear}</p>
                            ${gpa ? `<p style="color: #667eea; font-weight: 600; font-size: 11px;">GPA: ${gpa}</p>` : ''}
                        </div>
                    `;
                }
            });
            
            // Get experience
            const experienceItems = document.querySelectorAll('.experience-item');
            let experienceHtml = '';
            experienceItems.forEach(item => {
                const jobTitle = item.querySelector('.jobTitle').value || 'Job Title';
                const company = item.querySelector('.company').value || 'Company';
                const startDate = item.querySelector('.startDate').value || '';
                const endDate = item.querySelector('.endDate').value || '';
                const description = item.querySelector('.description').value || 'Description of responsibilities and achievements.';
                
                if (jobTitle && company && startDate) {
                    const start = new Date(startDate).getFullYear();
                    const end = endDate ? new Date(endDate).getFullYear() : 'Present';
                    const duration = `${start} - ${end}`;
                    
                    experienceHtml += `
                        <div style="margin-bottom: 15px; padding: 10px; background: #f9f9f9; border-left: 3px solid #667eea;">
                            <h4 style="color: #000; font-size: 14px; margin-bottom: 6px; font-weight: bold;">${jobTitle}</h4>
                            <p style="color: #333; font-weight: 500; margin-bottom: 4px; font-size: 12px;">${company}</p>
                            <p style="color: #333; font-size: 11px; margin-bottom: 6px;">${duration}</p>
                            <p style="color: #000; font-size: 11px; line-height: 1.3;">${description}</p>
                        </div>
                    `;
                }
            });
            
            // Create skills HTML
            const skillsHtml = skills.map(skill => 
                `<span style="background: #667eea; color: white; padding: 4px 8px; border-radius: 10px; font-size: 10px; font-weight: 500; margin: 2px; display: inline-block;">${skill}</span>`
            ).join('');
            
            // Create the complete PDF content
            const pdfContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>${name} - Resume</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            margin: 0;
                            padding: 20px;
                            background: white;
                            color: black;
                            line-height: 1.4;
                        }
                        .resume-container {
                            max-width: 800px;
                            margin: 0 auto;
                        }
                        .header {
                            text-align: center;
                            margin-bottom: 25px;
                            padding-bottom: 15px;
                            border-bottom: 2px solid #667eea;
                        }
                        .name {
                            font-size: 24px;
                            color: #000;
                            margin-bottom: 10px;
                            font-weight: bold;
                        }
                        .contact {
                            color: #000;
                            font-size: 12px;
                            margin-bottom: 5px;
                        }
                        .section {
                            margin-bottom: 20px;
                        }
                        .section-title {
                            color: #000;
                            font-size: 16px;
                            margin-bottom: 12px;
                            border-bottom: 1px solid #ccc;
                            padding-bottom: 5px;
                            font-weight: bold;
                            text-transform: uppercase;
                        }
                        .section-content {
                            color: #000;
                            font-size: 12px;
                            line-height: 1.4;
                            margin-bottom: 8px;
                        }
                        .skill-chip {
                            background: #667eea;
                            color: white;
                            padding: 4px 8px;
                            border-radius: 10px;
                            font-size: 10px;
                            font-weight: 500;
                            margin: 2px;
                            display: inline-block;
                        }
                        .item {
                            margin-bottom: 15px;
                            padding: 10px;
                            background: #f9f9f9;
                            border-left: 3px solid #667eea;
                        }
                        .item-title {
                            color: #000;
                            font-size: 14px;
                            margin-bottom: 6px;
                            font-weight: bold;
                        }
                        .item-subtitle {
                            color: #333;
                            font-weight: 500;
                            margin-bottom: 4px;
                            font-size: 12px;
                        }
                        .item-date {
                            color: #333;
                            font-size: 11px;
                            margin-bottom: 6px;
                        }
                        .item-description {
                            color: #000;
                            font-size: 11px;
                            line-height: 1.3;
                        }
                        @media print {
                            body { margin: 0; padding: 15px; }
                            .resume-container { max-width: none; }
                        }
                    </style>
                </head>
                <body>
                    <div class="resume-container">
                        <!-- Header -->
                        <div class="header">
                            <h1 class="name">${name}</h1>
                            <p class="contact">${email}</p>
                            <p class="contact">${phone}</p>
                        </div>
                        
                        <!-- Profile Summary -->
                        <div class="section">
                            <h3 class="section-title">Professional Summary</h3>
                            <p class="section-content">${summary}</p>
                        </div>
                        
                        <!-- Skills -->
                        <div class="section">
                            <h3 class="section-title">Skills</h3>
                            <div>
                                ${skillsHtml}
                            </div>
                        </div>
                        
                        <!-- Education -->
                        <div class="section">
                            <h3 class="section-title">Education</h3>
                            ${educationHtml || `
                                <div class="item">
                                    <h4 class="item-title">Bachelor of Science in Computer Science</h4>
                                    <p class="item-subtitle">University Name</p>
                                    <p class="item-date">Graduated: 2024</p>
                                </div>
                            `}
                        </div>
                        
                        <!-- Experience -->
                        <div class="section">
                            <h3 class="section-title">Work Experience</h3>
                            ${experienceHtml || `
                                <div class="item">
                                    <h4 class="item-title">Software Engineer</h4>
                                    <p class="item-subtitle">Tech Company</p>
                                    <p class="item-date">2023 - Present</p>
                                    <p class="item-description">Developed and maintained web applications using modern technologies.</p>
                                </div>
                            `}
                        </div>
                    </div>
                </body>
                </html>
            `;
            
            // Write content to the new window
            printWindow.document.write(pdfContent);
            printWindow.document.close();
            
            // Wait for content to load, then print
            printWindow.onload = function() {
                setTimeout(() => {
                    printWindow.print();
                    printWindow.close();
                }, 500);
            };
            
        } catch (error) {
            console.error('PDF generation failed:', error);
            alert('PDF generation failed. Please try using browser print (Ctrl+P) instead.');
            window.print();
        } finally {
            // Reset button state
            downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download PDF';
            downloadBtn.disabled = false;
        }
    }
    
    // Initial setup
    updatePreview();
    
    // Global function for remove buttons
    window.updatePreview = updatePreview;
});


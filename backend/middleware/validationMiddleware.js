/**
 * ST1 Syllabus Concept: Request validation and defensive programming
 */

export function validateRegistration(req, res, next) {
  const { name, email, password, role } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: Name is required and must be at least 2 characters.'
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: A valid email address is required.'
    });
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: Password must be at least 6 characters long.'
    });
  }

  // Prevent role escalation during public registration:
  // Admin cannot be self-registered
  const allowedRoles = ['Candidate', 'Reviewer', 'Recruiter'];
  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({
      success: false,
      error: `Validation failed: Invalid role '${role}'. Self-registration permitted only for: ${allowedRoles.join(', ')}`
    });
  }

  next();
}

export function validateLogin(req, res, next) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: Email and password are both required.'
    });
  }
  next();
}

export function validateProject(req, res, next) {
  const { title, description, category, technologies } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: Project title must be at least 3 characters.'
    });
  }

  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: Description must be at least 10 characters explaining your implementation.'
    });
  }

  const validCategories = [
    'Systems', 'Full-stack', 'Frontend', 'Backend',
    'Machine Learning', 'Mobile', 'Developer Tools', 'Open Source'
  ];
  if (category && !validCategories.includes(category)) {
    return res.status(400).json({
      success: false,
      error: `Validation failed: Invalid category. Must be one of: ${validCategories.join(', ')}`
    });
  }

  if (technologies && !Array.isArray(technologies)) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: Technologies must be provided as an array of strings.'
    });
  }

  next();
}

export function validateRubricScores(req, res, next) {
  const { rubric } = req.body;

  if (!rubric || typeof rubric !== 'object') {
    return res.status(400).json({
      success: false,
      error: 'Validation failed: An evaluation rubric object is required.'
    });
  }

  const requiredCriteria = [
    'codeQuality', 'technicalUnderstanding', 'problemSolving',
    'projectFunctionality', 'evidenceQuality', 'communication'
  ];

  for (const criterion of requiredCriteria) {
    const val = rubric[criterion];
    if (val === undefined || typeof val !== 'number' || val < 0 || val > 5 || !Number.isInteger(val)) {
      return res.status(400).json({
        success: false,
        error: `Validation failed: Criterion '${criterion}' must be an integer between 0 and 5.`
      });
    }
  }

  next();
}

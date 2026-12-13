// Middleware de validation avancée
export const validateProduct = (req, res, next) => {
  const { name, brand, price, category, description } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('Product name must be at least 2 characters');
  }

  if (!brand || brand.trim().length < 2) {
    errors.push('House is required');
  }

  if (!price || isNaN(price) || price < 0) {
    errors.push('Price must be a positive number');
  }

  if (!category) {
    errors.push('Category is required');
  }

  if (!description || description.trim().length < 10) {
    errors.push('Description must be at least 10 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors,
    });
  }

  next();
};

export const validateOrder = (req, res, next) => {
  const { items, shippingAddress } = req.body;
  const errors = [];

  if (!items || !Array.isArray(items) || items.length === 0) {
    errors.push('The cart cannot be empty');
  }

  if (items) {
    items.forEach((item, index) => {
      if (!item.productId) {
        errors.push(`Article ${index + 1}: ID produit manquant`);
      }
      if (!item.quantity || item.quantity < 1) {
        errors.push(`Line ${index + 1}: invalid quantity`);
      }
    });
  }

  if (!shippingAddress) {
    errors.push('Delivery address required');
  } else {
    const { firstName, lastName, street, city, postalCode } = shippingAddress;
    if (!firstName) errors.push('First name required');
    if (!lastName) errors.push('Last name required');
    if (!street) errors.push('Street required');
    if (!city) errors.push('City required');
    if (!postalCode) errors.push('Postcode required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors,
    });
  }

  next();
};

export const validateUser = (req, res, next) => {
  const { firstName, lastName, email, password } = req.body;
  const errors = [];

  if (!firstName || firstName.trim().length < 2) {
    errors.push('First name must be at least 2 characters');
  }

  if (!lastName || lastName.trim().length < 2) {
    errors.push('Last name must be at least 2 characters');
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push('Invalid email');
  }

  if (!password || password.length < 6) {
    errors.push('Password must be at least 6 characters');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors,
    });
  }

  next();
};

export const validateBrand = (req, res, next) => {
  const { name, description, country } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) {
    errors.push('House name is required');
  }

  if (!description || description.trim().length < 10) {
    errors.push('Description must be at least 10 characters');
  }

  if (!country) {
    errors.push('Country of origin is required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation errors',
      errors,
    });
  }

  next();
};

export const sanitizeInput = (req, res, next) => {
  // Removes every '<' and '>' (no tag can be formed, linear time) and MongoDB operators
  // from every client input. Output is rendered by React as text; see docs/SECURITY_SANITIZER.md.
  const sanitize = (obj) => {
    if (typeof obj === 'string') {
      return obj.trim().replace(/[<>]/g, '');
    }
    if (Array.isArray(obj)) {
      return obj.map(sanitize);
    }
    if (obj && typeof obj === 'object') {
      const sanitized = {};
      for (const key in obj) {
        // MongoDB operators ($ne, $gt…) and dotted paths must never come from a client.
        if (key.startsWith('$') || key.includes('.')) continue;
        const value = sanitize(obj[key]);
        // An object emptied of its operators carries nothing: drop it.
        if (value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 0) continue;
        sanitized[key] = value;
      }
      return sanitized;
    }
    return obj;
  };

  req.body = sanitize(req.body);
  req.query = sanitize(req.query);
  req.params = sanitize(req.params);

  next();
};

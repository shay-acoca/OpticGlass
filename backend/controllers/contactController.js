import Contact from '../models/Contact.js';
import Message from '../models/Message.js';

export const submitContact = async (req, res) => {
  try {
    // Saved as a Message: that is the collection the admin dashboard reads.
    // Only the form's fields are taken from the request.
    const { firstName = '', lastName = '', email, phone, subject, message: text } = req.body;
    const message = await Message.create({
      name: `${firstName} ${lastName}`.trim(),
      email,
      phone,
      subject,
      message: text,
    });
    
    res.status(201).json({
      success: true,
      message: 'Your message has been saved for the demo admin dashboard. No email is sent.',
      data: message
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const updateMessageStatus = async (req, res) => {
  try {
    const message = await Contact.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, read: true },
      { returnDocument: 'after' }
    );
    
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }
    
    res.json({
      success: true,
      data: message
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const deleteMessage = async (req, res) => {
  try {
    const message = await Contact.findByIdAndDelete(req.params.id);
    
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Message deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

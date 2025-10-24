function isAuthenticated(req, res, next) {
    console.log('isAuthenticated middleware called' , req.session.userId);
    
    // Check if session exists and has userId
    if (!req.session || !req.session.userId) {
        return res.status(401).json({ message: "User is not authenticated" });
    }
   
    
   
    
    next();
}

export default isAuthenticated;




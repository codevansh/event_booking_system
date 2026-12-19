const adminOnly = (req, res, next) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({
                success: false,
                msg: "Access Denied, Admin Only"
            })
        }
        next()
    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal server error"
        })
    }
}

export default adminOnly 
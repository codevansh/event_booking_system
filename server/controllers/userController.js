import User from '../models/User.js'

const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password')

        if (!user) {
            return res.status(404).json({
                success: false,
                msg: "User not found"
            })
        }

        return res.status(200).json({
            success: true,
            user
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            msg: "Internal server error",
            error: error.message
        })
    }
}

export default { getProfile }
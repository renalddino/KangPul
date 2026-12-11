const {User, UserProfile} = require("../models/index")

class UserController {
    static getRegister(req, res) {
        res.render('register')
    }

    static async postRegister(req, res) {
        try {
            const {username, email, password, role} = req.body
            await User.create({username, email, password, role})

            res.redirect('/login?message=Registrasi berhasil, silakan login')
        } catch (error) {
            if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
                let errors = error.errors.map(el => el.message)
                res.redirect(`/register?errors=${errors}`)
            } else {
                res.send(error)
            }
        }
    }

    static getLogin(req, res) {
        res.render('login')
    }

    static async postLogin(req, res) {
        try {
            const {email, password} = req.body
            let data = await User.findOne({
                where: {
                    email: email
                }
            })

            if (!data || !data.comparePassword(password)) {
                return res.redirect('/login?errors=Email atau password salah')
            }

            req.session.user = {
                id: data.id,
                username: data.username,
                role: data.role
            }

            res.redirect(`/services?message=Selamat datang, ${data.username}`)
        } catch (error) {
            res.send(error)
        }
    }

    static logout(req, res) {
        req.session.destroy(() => {
            res.redirect('/?message=Kamu sudah logout')
        })
    }

    static async getProfile(req, res) {
        try {
            let data = await User.findByPk(req.session.user.id, {
                include: UserProfile
            })

            res.render('profile', {data})
        } catch (error) {
            res.send(error)
        }
    }

    static async postProfile(req, res) {
        try {
            const {fullName, phoneNumber, address} = req.body

            await UserProfile.update({
                fullName: fullName || null,
                phoneNumber: phoneNumber || null,
                address: address || null
            }, {
                where: {
                    UserId: req.session.user.id
                }
            })

            res.redirect('/profile?message=Profil berhasil diperbarui')
        } catch (error) {
            if (error.name === "SequelizeValidationError") {
                let errors = error.errors.map(el => el.message)
                res.redirect(`/profile?errors=${errors}`)
            } else {
                res.send(error)
            }
        }
    }
}

module.exports = UserController

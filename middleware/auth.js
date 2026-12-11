const isLogin = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/login?errors=Silakan login terlebih dahulu')
    }
    next()
}

const isSeller = (req, res, next) => {
    if (req.session.user.role !== 'seller') {
        return res.redirect('/services?errors=Halaman ini khusus seller')
    }
    next()
}

const isBuyer = (req, res, next) => {
    if (req.session.user.role !== 'buyer') {
        return res.redirect('/services?errors=Fitur booking khusus buyer')
    }
    next()
}

module.exports = {isLogin, isSeller, isBuyer}

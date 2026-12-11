const {GuardService, Category} = require("../models/index")
const {formatRp, formatDate, shortText} = require("../helper/helper")

class ServiceController {
    static async list(req, res) {
        try {
            const {q, categoryId, maxPrice, sort} = req.query
            let data = await GuardService.search(q, categoryId, maxPrice, sort)
            let categories = await Category.findAll()

            res.render('services', {data, categories, q, categoryId, maxPrice, sort, shortText, action: '/services'})
        } catch (error) {
            res.send(error)
        }
    }

    static async manage(req, res) {
        try {
            const {q, categoryId, maxPrice, sort} = req.query
            let data = await GuardService.search(q, categoryId, maxPrice, sort)
            let categories = await Category.findAll()

            res.render('manage', {data, categories, q, categoryId, maxPrice, sort, formatDate, action: '/services/manage'})
        } catch (error) {
            res.send(error)
        }
    }

    static async detail(req, res) {
        try {
            const {serviceId} = req.params
            let data = await GuardService.findByPk(serviceId, {
                include: Category
            })

            if (!data) {
                return res.redirect('/services?errors=Jasa tidak ditemukan')
            }

            res.render('detail', {data})
        } catch (error) {
            res.send(error)
        }
    }

    static async getAdd(req, res) {
        try {
            let categories = await Category.findAll()

            res.render('service-form', {data: {}, categories, action: '/services/add', title: 'Tambah Jasa Baru'})
        } catch (error) {
            res.send(error)
        }
    }

    static async postAdd(req, res) {
        try {
            const {name, description, price, imgUrl, location, CategoryId} = req.body

            await GuardService.create({
                name: name,
                description: description,
                price: price || null,
                imgUrl: imgUrl,
                location: location,
                CategoryId: CategoryId || null
            })

            res.redirect(`/services/manage?message=Jasa ${name} berhasil ditambahkan`)
        } catch (error) {
            if (error.name === "SequelizeValidationError") {
                let errors = error.errors.map(el => el.message)
                res.redirect(`/services/add?errors=${errors}`)
            } else {
                res.send(error)
            }
        }
    }

    static async getEdit(req, res) {
        try {
            const {serviceId} = req.params
            let data = await GuardService.findByPk(serviceId)
            let categories = await Category.findAll()

            if (!data) {
                return res.redirect('/services/manage?errors=Jasa tidak ditemukan')
            }

            res.render('service-form', {data, categories, action: `/services/${serviceId}/edit`, title: `Edit: ${data.name}`})
        } catch (error) {
            res.send(error)
        }
    }

    static async postEdit(req, res) {
        const {serviceId} = req.params
        try {
            const {name, description, price, imgUrl, location, CategoryId} = req.body

            await GuardService.update({
                name: name,
                description: description,
                price: price || null,
                imgUrl: imgUrl,
                location: location,
                CategoryId: CategoryId || null
            }, {
                where: {
                    id: serviceId
                }
            })

            res.redirect(`/services/manage?message=Jasa ${name} berhasil diperbarui`)
        } catch (error) {
            if (error.name === "SequelizeValidationError") {
                let errors = error.errors.map(el => el.message)
                res.redirect(`/services/${serviceId}/edit?errors=${errors}`)
            } else {
                res.send(error)
            }
        }
    }

    static delete(req, res) {
        const {serviceId} = req.params
        let name = ''

        GuardService.findByPk(serviceId)
            .then(data => {
                if (!data) {
                    throw new Error('Jasa tidak ditemukan')
                }
                name = data.name
                return data.destroy()
            })
            .then(() => {
                res.redirect(`/services/manage?message=Jasa ${name} berhasil dihapus`)
            })
            .catch(error => {
                res.redirect(`/services/manage?errors=${error.message}`)
            })
    }
}

module.exports = ServiceController

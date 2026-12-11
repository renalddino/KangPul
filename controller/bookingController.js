const QRCode = require('qrcode')
const {Booking, GuardService, Category, User} = require("../models/index")
const {formatRp, formatDate} = require("../helper/helper")

class BookingController {
    static async list(req, res) {
        try {
            const {user} = req.session

            let option = {
                include: [{
                    model: GuardService,
                    include: Category
                }, User],
                order: [['createdAt', 'DESC']]
            }

            if (user.role === 'buyer') {
                option.where = {
                    UserId: user.id
                }
            }

            let data = await Booking.findAll(option)

            res.render('bookings', {data, formatRp, formatDate})
        } catch (error) {
            res.send(error)
        }
    }

    static async postAdd(req, res) {
        const {serviceId} = req.params
        try {
            const {bookingDate, durationHours} = req.body
            let service = await GuardService.findByPk(serviceId)

            if (!service) {
                return res.redirect('/services?errors=Jasa tidak ditemukan')
            }

            await Booking.create({
                UserId: req.session.user.id,
                GuardServiceId: service.id,
                bookingDate: bookingDate || null,
                durationHours: durationHours || null,
                totalPrice: service.price * (Number(durationHours) || 0)
            })

            res.redirect('/bookings?message=Booking berhasil dibuat, tunggu konfirmasi seller')
        } catch (error) {
            if (error.name === "SequelizeValidationError") {
                let errors = error.errors.map(el => el.message)
                res.redirect(`/services/${serviceId}?errors=${errors}`)
            } else {
                res.send(error)
            }
        }
    }

    static async ticket(req, res) {
        try {
            const {bookingId} = req.params
            const {user} = req.session

            let data = await Booking.findByPk(bookingId, {
                include: [{
                    model: GuardService,
                    include: Category
                }, User]
            })

            if (!data) {
                return res.redirect('/bookings?errors=Tiket tidak ditemukan')
            }

            if (user.role === 'buyer' && data.UserId !== user.id) {
                return res.redirect('/bookings?errors=Tiket ini bukan milikmu')
            }

            let text = `KANG PUKUL\nBooking #${data.id}\nLayanan: ${data.GuardService.name}\nTanggal: ${data.bookingDate}\nDurasi: ${data.durationHours} jam\nStatus: ${data.status}`
            let qr = await QRCode.toDataURL(text)

            res.render('ticket', {data, qr, formatRp, formatDate})
        } catch (error) {
            res.send(error)
        }
    }

    static async confirm(req, res) {
        try {
            const {bookingId} = req.params
            let data = await Booking.findByPk(bookingId)

            if (!data) {
                return res.redirect('/bookings?errors=Booking tidak ditemukan')
            }

            await data.update({status: 'confirmed'})

            res.redirect(`/bookings?message=Booking #${data.id} dikonfirmasi`)
        } catch (error) {
            res.send(error)
        }
    }
}

module.exports = BookingController

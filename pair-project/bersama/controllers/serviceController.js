const { GuardService, Category, User, UserProfile } = require('../models');

class ServiceController {
  // GET /services -> tampilan kartu
  static async list(req, res) {
    try {
      let q = req.query.q || '';
      let categoryId = req.query.categoryId || '';
      let maxPrice = req.query.maxPrice || '';
      let sort = req.query.sort || 'newest';

      let services = await GuardService.search({ q, categoryId, maxPrice, sort });
      let categories = await Category.findAll();

      res.render('services/index', {
        title: 'Daftar Jasa',
        services: services,
        categories: categories,
        filters: { q, categoryId, maxPrice, sort },
        action: '/services'
      });
    } catch (err) {
      res.send(err.message);
    }
  }

  // GET /services/manage -> tampilan tabel
  static async manage(req, res) {
    try {
      let q = req.query.q || '';
      let categoryId = req.query.categoryId || '';
      let maxPrice = req.query.maxPrice || '';
      let sort = req.query.sort || 'newest';
      let userId = req.session.user.id;

      let services = await GuardService.search({ q, categoryId, maxPrice, sort, userId });
      let categories = await Category.findAll();

      res.render('services/manage', {
        title: 'Kelola Jasa',
        services: services,
        categories: categories,
        filters: { q, categoryId, maxPrice, sort },
        action: '/services/manage'
      });
    } catch (err) {
      res.send(err.message);
    }
  }

  // GET /services/:id
  static async detail(req, res) {
    try {
      let service = await GuardService.findByPk(req.params.id, {
        include: [Category, { model: User, include: UserProfile }]
      });

      if (!service) {
        return res.send('Jasa tidak ditemukan');
      }

      res.render('services/detail', { title: service.name, service: service });
    } catch (err) {
      res.send(err.message);
    }
  }

  // GET /services/add
  static async addForm(req, res) {
    try {
      let categories = await Category.findAll();
      res.render('services/form', {
        title: 'Tambah Jasa',
        heading: 'Tambah jasa baru',
        action: '/services/add',
        service: {},
        categories: categories,
        errors: []
      });
    } catch (err) {
      res.send(err.message);
    }
  }

  // POST /services/add
  static async add(req, res) {
    try {
      let name = req.body.name;
      let description = req.body.description;
      let price = req.body.price;
      let imgUrl = req.body.imgUrl;
      let location = req.body.location;
      let CategoryId = req.body.CategoryId;

      // form kosong mengirim '', ubah jadi null supaya validasi notNull jalan
      if (price === '') price = null;
      if (CategoryId === '') CategoryId = null;

      await GuardService.create({
        name: name,
        description: description,
        price: price,
        imgUrl: imgUrl,
        location: location,
        CategoryId: CategoryId,
        UserId: req.session.user.id
      });

      res.redirect('/services/manage?msg=' + encodeURIComponent('Jasa ' + name + ' berhasil ditambahkan'));
    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        let errors = err.errors.map((e) => e.message);
        let categories = await Category.findAll();
        res.render('services/form', {
          title: 'Tambah Jasa',
          heading: 'Tambah jasa baru',
          action: '/services/add',
          service: req.body,
          categories: categories,
          errors: errors
        });
      } else {
        res.send(err.message);
      }
    }
  }

  // GET /services/:id/edit
  static async editForm(req, res) {
    try {
      let service = await GuardService.findByPk(req.params.id);

      if (!service) {
        return res.send('Jasa tidak ditemukan');
      }
      if (service.UserId !== req.session.user.id) {
        return res.send('Jasa ini bukan milikmu');
      }

      let categories = await Category.findAll();
      res.render('services/form', {
        title: 'Edit Jasa',
        heading: 'Edit: ' + service.name,
        action: '/services/' + service.id + '/edit',
        service: service,
        categories: categories,
        errors: []
      });
    } catch (err) {
      res.send(err.message);
    }
  }

  // POST /services/:id/edit
  static async update(req, res) {
    try {
      let service = await GuardService.findByPk(req.params.id);

      if (!service) {
        return res.send('Jasa tidak ditemukan');
      }
      if (service.UserId !== req.session.user.id) {
        return res.send('Jasa ini bukan milikmu');
      }

      let name = req.body.name;
      let description = req.body.description;
      let price = req.body.price;
      let imgUrl = req.body.imgUrl;
      let location = req.body.location;
      let CategoryId = req.body.CategoryId;

      if (price === '') price = null;
      if (CategoryId === '') CategoryId = null;

      await service.update({
        name: name,
        description: description,
        price: price,
        imgUrl: imgUrl,
        location: location,
        CategoryId: CategoryId
      });

      res.redirect('/services/manage?msg=' + encodeURIComponent('Jasa ' + name + ' berhasil diperbarui'));
    } catch (err) {
      if (err.name === 'SequelizeValidationError') {
        let errors = err.errors.map((e) => e.message);
        let categories = await Category.findAll();
        let dataForm = req.body;
        dataForm.id = req.params.id;
        res.render('services/form', {
          title: 'Edit Jasa',
          heading: 'Edit jasa',
          action: '/services/' + req.params.id + '/edit',
          service: dataForm,
          categories: categories,
          errors: errors
        });
      } else {
        res.send(err.message);
      }
    }
  }

  // POST /services/:id/delete -> promise chaining + notifikasi
  static delete(req, res) {
    let namaJasa = '';

    GuardService.findOne({
      where: { id: req.params.id, UserId: req.session.user.id }
    })
      .then((service) => {
        if (!service) {
          throw new Error('Jasa tidak ditemukan atau bukan milikmu');
        }
        namaJasa = service.name;
        return service.destroy();
      })
      .then(() => {
        res.redirect('/services/manage?msg=' + encodeURIComponent('Jasa ' + namaJasa + ' berhasil dihapus'));
      })
      .catch((err) => {
        res.redirect('/services/manage?type=error&msg=' + encodeURIComponent(err.message));
      });
  }
}

module.exports = ServiceController;

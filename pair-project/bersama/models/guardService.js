'use strict';
const { Model, Op } = require('sequelize');
const formatRupiah = require('../../bagian-dino/helpers/formatRupiah');

module.exports = (sequelize, DataTypes) => {
  class GuardService extends Model {
    static associate(models) {
      GuardService.belongsTo(models.User);
      GuardService.belongsTo(models.Category);
      GuardService.hasMany(models.Booking);
      GuardService.belongsToMany(models.User, {              // M - M lewat Booking
        through: models.Booking,
        foreignKey: 'GuardServiceId',
        otherKey: 'UserId',
        as: 'Bookers'
      });
    }

    // getter: dipakai di view sebagai service.priceRupiah
    get priceRupiah() {
      return formatRupiah(this.price);
    }

    // static method: cari + filter + urutkan, semuanya pakai Op dari Sequelize
    static search({ q, categoryId, maxPrice, sort, userId } = {}) {
      const { Category, User } = sequelize.models;
      const where = {};

      if (q) {
        where[Op.or] = [
          { name: { [Op.iLike]: `%${q}%` } },
          { description: { [Op.iLike]: `%${q}%` } }
        ];
      }
      if (categoryId) where.CategoryId = categoryId;
      if (maxPrice && !Number.isNaN(Number(maxPrice))) where.price = { [Op.lte]: Number(maxPrice) };
      if (userId) where.UserId = userId;

      const sortOptions = {
        newest: [['createdAt', 'DESC']],
        price_asc: [['price', 'ASC']],
        price_desc: [['price', 'DESC']],
        name_asc: [['name', 'ASC']]
      };
      const order = sortOptions[sort] || sortOptions.newest;

      return GuardService.findAll({
        where,
        order,
        include: [Category, { model: User, attributes: ['id', 'username'] }]   // eager loading 3 tabel
      });
    }
  }

  GuardService.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'Nama jasa wajib diisi' },
        notEmpty: { msg: 'Nama jasa wajib diisi' }
      }
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: false,
      validate: {
        notNull: { msg: 'Deskripsi wajib diisi' },
        notEmpty: { msg: 'Deskripsi wajib diisi' },
        len: { args: [10, 500], msg: 'Deskripsi harus 10 sampai 500 karakter' }
      }
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: { msg: 'Harga wajib diisi' },
        isInt: { msg: 'Harga harus berupa angka bulat' },
        min: { args: [10000], msg: 'Harga minimal Rp 10.000' }
      }
    },
    imgUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: 'URL gambar wajib diisi' },
        notEmpty: { msg: 'URL gambar wajib diisi' },
        isUrl: { msg: 'URL gambar tidak valid (harus diawali http:// atau https://)' }
      }
    },
    location: {
      type: DataTypes.STRING,
      validate: { len: { args: [0, 100], msg: 'Area layanan maksimal 100 karakter' } }
    },
    UserId: { type: DataTypes.INTEGER, allowNull: false },
    CategoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { notNull: { msg: 'Kategori wajib dipilih' } }
    }
  }, { sequelize, modelName: 'GuardService' });
  return GuardService;
};

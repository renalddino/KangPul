'use strict';
const {
  Model, Op
} = require('sequelize');
const { formatRp } = require('../helper/helper');
module.exports = (sequelize, DataTypes) => {
  class GuardService extends Model {
    static associate(models) {
      GuardService.belongsTo(models.Category, {foreignKey: 'CategoryId'})
      GuardService.hasMany(models.Booking, {foreignKey: 'GuardServiceId'})
      GuardService.belongsToMany(models.User, {
        through: models.Booking,
        foreignKey: 'GuardServiceId',
        otherKey: 'UserId'
      })
    }

    get priceRupiah() {
      return formatRp(this.price)
    }

    static search(q, categoryId, maxPrice, sort) {
      let option = {
        include: sequelize.models.Category,
        where: {},
        order: [['createdAt', 'DESC']]
      }

      if (q) {
        option.where[Op.or] = [
          { name: { [Op.iLike]: `%${q}%` } },
          { description: { [Op.iLike]: `%${q}%` } }
        ]
      }

      if (categoryId) {
        option.where.CategoryId = categoryId
      }

      if (maxPrice && !isNaN(maxPrice)) {
        option.where.price = { [Op.lte]: Number(maxPrice) }
      }

      if (sort === 'price_asc') {
        option.order = [['price', 'ASC']]
      } else if (sort === 'price_desc') {
        option.order = [['price', 'DESC']]
      } else if (sort === 'name_asc') {
        option.order = [['name', 'ASC']]
      }

      return GuardService.findAll(option)
    }
  }
  GuardService.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
         notEmpty: {
          msg: 'Nama jasa wajib diisi'
        },
        notNull: {
          msg: 'Nama jasa wajib diisi'
        },
        notEmpty: {
          msg: 'Nama jasa wajib diisi'
        }
      }
    },
    description: {
      type: DataTypes.STRING(500),
      allowNull: false,
      validate: {
         notEmpty: {
          msg: 'Deskripsi wajib diisi'
        },
        notNull: {
          msg: 'Deskripsi wajib diisi'
        },
        notEmpty: {
          msg: 'Deskripsi wajib diisi'
        },
        len: {
          args: [10, 500],
          msg: 'Deskripsi harus 10 sampai 500 karakter'
        }
      }
    },
    price: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
         notEmpty: {
          msg: 'Harga wajib diisi'
        },
        notNull: {
          msg: 'Harga wajib diisi'
        },
        isInt: {
          msg: 'Harga harus berupa angka bulat'
        },
        min: {
          args: [10000],
          msg: 'Harga minimal Rp 10.000'
        }
      }
    },
    imgUrl: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
         notEmpty: {
          msg: 'URL gambar wajib diisi'
        },
        notNull: {
          msg: 'URL gambar wajib diisi'
        },
        notEmpty: {
          msg: 'URL gambar wajib diisi'
        },
        isUrl: {
          msg: 'URL gambar tidak valid (harus diawali http atau https)'
        }
      }
    },
    location: {
      type: DataTypes.STRING,
      validate: {
        len: {
          args: [0, 100],
          msg: 'Area layanan maksimal 100 karakter'
        }
      }
    },
    CategoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        notNull: {
          msg: 'Kategori wajib dipilih'
        }
      }
    }
  }, {
    sequelize,
    modelName: 'GuardService',
  });
  return GuardService;
};

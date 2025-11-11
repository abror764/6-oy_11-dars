import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from '../config/database';

interface PaymentInfoAttributes {
  id: number;
  orderId: number;
  firstName: string;
  companyName?: string;
  streetAddress: string;
  addressOptional?: string;
  townCity: string;
  phoneNumber: string;
  emailAddress: string;
  paymentMethod: string;
  createdAt?: Date;
  updatedAt?: Date;
}

interface PaymentInfoCreationAttributes extends Optional<PaymentInfoAttributes, 'id' | 'companyName' | 'addressOptional'> { }

class PaymentInfo extends Model<PaymentInfoAttributes, PaymentInfoCreationAttributes> implements PaymentInfoAttributes {
  public id!: number;
  public orderId!: number;
  public firstName!: string;
  public companyName?: string;
  public streetAddress!: string;
  public addressOptional?: string;
  public townCity!: string;
  public phoneNumber!: string;
  public emailAddress!: string;
  public paymentMethod!: string;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

PaymentInfo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    orderId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: 'orders',
        key: 'id',
      },
      onDelete: 'CASCADE',
    },
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    companyName: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    streetAddress: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    addressOptional: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
    townCity: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    phoneNumber: {
      type: DataTypes.STRING(20),
      allowNull: false,
    },
    emailAddress: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    paymentMethod: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'payment_info',
    timestamps: true,
  }
);

export default PaymentInfo;

"use strict";

module.exports = (sequelize, DataTypes) => {
	const Medico = sequelize.define(
		"Medico",
		{
			crm: {
				type: DataTypes.STRING,
				primaryKey: true,
			},
			nome: DataTypes.STRING,
			email_usuario: DataTypes.STRING,
            especialidade: DataTypes.STRING,
            foto_url: DataTypes.STRING,
		},
		{
			sequelize,
			tableName: "medico",
			schema: "public",
			freezeTableName: true,
			timestamps: false,
		},
	);

	Medico.associate = function (models) {
		Medico.hasMany(models.Consulta, {
			foreignKey: "crm_medico",
			sourceKey: "crm",
		});
        Medico.hasMany(models.Exame, {
            foreignKey: "crm_medico",
            sourceKey: "crm",
        });
        Medico.belongsTo(models.Usuario, {
            foreignKey: "email_usuario",
            targetKey: "email",
        });
	};

	return Medico;
};

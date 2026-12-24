import app from './app.js';
import config from './config/config.js';
import db from './models/index.js';

const {sequelize} = db;

const startServer = async () =>{
    try {
        await sequelize.authenticate();
        console.log('MySQL connected via Sequelize.');

        await sequelize.sync();

        app.listen(config.port , ()=>{
            console.log(`Server running on http://localhost:${config.port}`);
        });

    } catch (error) {
        const details = error.message || error.parent?.code || error.name || String(error);
        console.error('Failed to start server:', details);
        if (!error.message) {
            console.error(error);
        }
        process.exit(1);
    }
};

startServer();

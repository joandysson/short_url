import { dataSource } from './dataSource';

dataSource.initialize()
    .then(() => console.log('Successfully connected with database'))
    .catch((error) => console.log('Connection database error', error.message));

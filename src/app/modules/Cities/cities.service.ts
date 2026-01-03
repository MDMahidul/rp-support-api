import { db } from '../../../server';

const getAllCities = async () => {
  const sql = `SELECT * FROM cities`;

  const [rows] = await db.execute(sql);

  return { result: rows };
};
export const CitiesService = { getAllCities };

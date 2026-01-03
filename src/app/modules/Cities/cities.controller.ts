import httpStatus from 'http-status';
import { CitiesService } from './cities.service';

const getCities = async (req: Request, res: Response) => {
  try {
    const data = await CitiesService.getAllCities();

    res.status(200).json({
      statusCode: httpStatus.OK,
      success: true,
      message: 'Cities fetched successfully',
      data: data.result,
    });
  } catch (error) {
    res.status(500).json({
      statusCode: httpStatus.INTERNAL_SERVER_ERROR,
      success: false,
      message: 'Something went wrong',
      error,
    });
  }
};

export const CitiesController = { getCities };

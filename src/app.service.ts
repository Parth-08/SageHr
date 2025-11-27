import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';

import { AxiosResponse } from 'axios';
import { json } from 'stream/consumers';

@Injectable()
export class AppService {
  constructor(private readonly httpService: HttpService) {}

  getHello(): string {
    return 'Hello World!';
  }

  async getEmployees(): Promise<AxiosResponse> {
    let url =
      'https://stackone3.sage.hr/api/employees?page=1&team_history=true&employment_status_history=true&position_history=true';

    let response = await this.httpService.axiosRef.get(url, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Auth-Token':
          'e0f7b5884590775e9d7d7cd9cb9f3840261ced723e611b12d6ef1f4f77297afe3d47d1864022a559',
      },
    });

    return response.data;
  }

  async getEmployeesById(id: number): Promise<AxiosResponse> {
    let url = `https://stackone3.sage.hr/api/employees/${id}team_history=true&employment_status_history=true&position_history=true`;

    let response = await this.httpService.axiosRef.get(url, {
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Auth-Token':
          'e0f7b5884590775e9d7d7cd9cb9f3840261ced723e611b12d6ef1f4f77297afe3d47d1864022a559',
      },
    });

    return response.data;
  }

  async addEmployee(body): Promise<AxiosResponse> {
    let url = `https://stackone3.sage.hr/api/employees`;
    
    let response = await this.httpService.axiosRef.post(url, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        "Accept": 'application/json',
        'X-Auth-Token':`e0f7b5884590775e9d7d7cd9cb9f3840261ced723e611b12d6ef1f4f77297afe3d47d1864022a559`,
      },
      body: JSON.stringify(body),
    });

    return response.data;
  }
}

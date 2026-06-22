import { Controller, Get, Header } from '@nestjs/common';
import { PortfolioService } from './portfolio.service';
import { renderPortfolioPage } from './render-portfolio';

@Controller()
export class PortfolioController {
  constructor(private readonly portfolioService: PortfolioService) {}

  @Get()
  @Header('Content-Type', 'text/html; charset=utf-8')
  getPortfolio(): string {
    return renderPortfolioPage(this.portfolioService.getPortfolio());
  }
}

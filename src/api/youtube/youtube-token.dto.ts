import { IsString, IsNotEmpty } from 'class-validator';

export class CreateYoutubeTokenDto {
  @IsString()
  @IsNotEmpty()
  channelId: string;

  @IsString()
  @IsNotEmpty()
  userId: string;
}

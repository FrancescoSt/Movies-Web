import { StreamingChannel } from './StreamingChannels';

export interface Movie {
    id: number;
    title: string;
    subtitle: string;
    director: string;
    description: string;
    streaming_channels: StreamingChannel[];
}

// Dati da inviare al backend per creare un film (POST /movies/)
export interface NewMovie {
    title: string;
    subtitle: string;
    director: string;
    description: string;
    streaming_channel_ids: number[];
}

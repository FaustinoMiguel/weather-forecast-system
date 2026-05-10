<?php

declare(strict_types=1);

final class ExternalWeatherService
{
    public function forecast(string $city): array
    {
        $geoUrl = 'https://geocoding-api.open-meteo.com/v1/search?count=1&language=pt&format=json&name=' . urlencode($city);
        $geo = $this->getJson($geoUrl);

        if (empty($geo['results'][0])) {
            throw new RuntimeException('Cidade nao encontrada.');
        }

        $place = $geo['results'][0];
        $weatherUrl = sprintf(
            'https://api.open-meteo.com/v1/forecast?latitude=%s&longitude=%s&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max&timezone=auto',
            urlencode((string) $place['latitude']),
            urlencode((string) $place['longitude'])
        );
        $weather = $this->getJson($weatherUrl);

        $days = [];
        foreach ($weather['daily']['time'] as $index => $date) {
            $days[] = [
                'date' => $date,
                'maxTemp' => $weather['daily']['temperature_2m_max'][$index],
                'minTemp' => $weather['daily']['temperature_2m_min'][$index],
                'precipitation' => $weather['daily']['precipitation_sum'][$index],
                'windSpeed' => $weather['daily']['wind_speed_10m_max'][$index],
            ];
        }

        return [
            'location' => [
                'id' => 0,
                'city' => $place['name'],
                'country' => $place['country_code'] ?? '',
                'note' => 'Open-Meteo',
            ],
            'forecast' => $days,
        ];
    }

    private function getJson(string $url): array
    {
        $json = file_get_contents($url);
        if ($json === false) {
            throw new RuntimeException('Falha ao consultar API externa.');
        }

        return json_decode($json, true, flags: JSON_THROW_ON_ERROR);
    }
}


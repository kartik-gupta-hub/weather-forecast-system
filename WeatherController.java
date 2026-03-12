package com.example.weatherapp.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import java.util.Map;

@RestController
@RequestMapping("/api/weather")
@CrossOrigin(origins = "*") // allow your JS frontend to access
public class WeatherController {

    private final String API_KEY = "8869ac5e5dd2712f2652ee56c9c296c8";

    @GetMapping("/{city}")
    public ResponseEntity<?> getWeather(@PathVariable String city) {
        String url = "https://api.openweathermap.org/data/2.5/weather?q=" + city +
                     "&units=metric&appid=" + API_KEY;

        RestTemplate restTemplate = new RestTemplate();
        Map response = restTemplate.getForObject(url, Map.class);

        return ResponseEntity.ok(response);
    }
}

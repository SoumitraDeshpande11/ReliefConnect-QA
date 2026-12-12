package com.reliefconnect.utils;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

/** Reads config.properties. Any value can be overridden on the command line, e.g. -Dheadless=false. */
public final class Config {

    private static final Properties PROPERTIES = new Properties();

    static {
        try (InputStream in = Config.class.getResourceAsStream("/config.properties")) {
            PROPERTIES.load(in);
        } catch (IOException e) {
            throw new RuntimeException("Could not read config.properties", e);
        }
    }

    private Config() {
    }

    public static String get(String key) {
        return System.getProperty(key, PROPERTIES.getProperty(key));
    }
}

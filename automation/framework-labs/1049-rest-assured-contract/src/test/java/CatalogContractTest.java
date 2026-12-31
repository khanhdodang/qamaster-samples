import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

class CatalogContractTest {
    private HttpServer server;
    private String base;

    @BeforeEach
    void start() throws IOException {
        server = HttpServer.create(new InetSocketAddress("127.0.0.1", 0), 0);
        server.createContext("/catalog", exchange -> {
            boolean found = exchange.getRequestURI().getPath().equals("/catalog/BOOK-1");
            byte[] body = (found
                ? "{\"sku\":\"BOOK-1\",\"available\":3}"
                : "{\"error\":\"not_found\"}").getBytes(StandardCharsets.UTF_8);
            exchange.getResponseHeaders().set("Content-Type", "application/json");
            exchange.sendResponseHeaders(found ? 200 : 404, body.length);
            try (var out = exchange.getResponseBody()) { out.write(body); }
        });
        server.start();
        base = "http://127.0.0.1:" + server.getAddress().getPort();
    }

    @AfterEach
    void stop() {
        if (server != null) server.stop(0);
    }

    @Test
    void knownSku() {
        given().baseUri(base).when().get("/catalog/BOOK-1").then()
            .statusCode(200).contentType("application/json")
            .body("sku", equalTo("BOOK-1")).body("available", equalTo(3));
    }

    @Test
    void unknownSku() {
        given().baseUri(base).when().get("/catalog/MISSING").then()
            .statusCode(404).contentType("application/json")
            .body("error", equalTo("not_found"));
    }
}

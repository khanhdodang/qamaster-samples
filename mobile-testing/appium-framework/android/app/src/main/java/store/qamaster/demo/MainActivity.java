package store.qamaster.demo;

import android.Manifest;
import android.app.Activity;
import android.content.pm.PackageManager;
import android.net.ConnectivityManager;
import android.os.Build;
import android.os.Bundle;
import android.text.InputType;
import android.view.View;
import android.webkit.WebView;
import android.widget.*;

public final class MainActivity extends Activity {

    private LinearLayout body;
    private int count;
    private boolean signedIn, confirmed, offline;
    private String permission = "Not requested";

    @Override
    public void onCreate(Bundle state) {
        super.onCreate(state);
        if (state != null) {
            count = state.getInt("count");
            signedIn = state.getBoolean("signedIn");
            confirmed = state.getBoolean("confirmed");
            offline = state.getBoolean("offline");
            permission = state.getString("permission", "Not requested");
        }
        if (signedIn) home();
        else login();
    }

    @Override
    public void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        out.putInt("count", count);
        out.putBoolean("signedIn", signedIn);
        out.putBoolean("confirmed", confirmed);
        out.putBoolean("offline", offline);
        out.putString("permission", permission);
    }

    private void page() {
        ScrollView sc = new ScrollView(this);
        body = new LinearLayout(this);
        body.setOrientation(LinearLayout.VERTICAL);
        int pad = (int) (16 * getResources().getDisplayMetrics().density);
        body.setPadding(pad, pad, pad, pad);
        sc.addView(body);
        setContentView(sc);
    }

    private TextView label(String text, String id) {
        TextView v = new TextView(this);
        v.setText(text);
        v.setTextSize(20);
        v.setContentDescription(id);
        body.addView(v);
        return v;
    }

    private EditText field(String hint, String id, int type) {
        EditText v = new EditText(this);
        v.setHint(hint);
        v.setContentDescription(id);
        v.setInputType(type);
        v.setSingleLine();
        body.addView(v);
        return v;
    }

    private Button button(String title, String id, Runnable run) {
        Button v = new Button(this);
        v.setText(title);
        v.setContentDescription(id);
        v.setOnClickListener(w -> run.run());
        body.addView(v);
        return v;
    }

    private void login() {
        page();
        label("BookCart Demo", "login-title");
        EditText user = field("Username", "username", InputType.TYPE_CLASS_TEXT);
        EditText pass = field(
            "Password",
            "password",
            InputType.TYPE_CLASS_TEXT | InputType.TYPE_TEXT_VARIATION_PASSWORD
        );
        TextView error = label("Invalid demo credentials", "login-error");
        error.setVisibility(View.GONE);
        button("Sign in", "login", () -> {
            if (
                user.getText().toString().equals("demo") &&
                pass.getText().toString().equals("demo-password")
            ) {
                signedIn = true;
                home();
            } else error.setVisibility(View.VISIBLE);
        });
    }

    private void home() {
        page();
        label("BookCart Home", "home-title");
        label("Cart items", "cart-label");
        label(Integer.toString(count), "cart-count");
        button("Add book", "add-book", () -> {
            count = 1;
            confirmed = false;
            home();
        });
        Button checkout = button("Checkout", "checkout", () -> {
            if (count > 0) {
                count = 0;
                confirmed = true;
                home();
            }
        });
        checkout.setEnabled(count > 0 && !offline);
        if (confirmed) label("Order confirmed", "order-confirmed");
        label(deviceConnected() ? "Connected" : "Disconnected", "device-network-status");
        button("Refresh device network", "refresh-network", this::home);
        label(offline ? "Offline (simulated)" : "Online (simulated)", "network-status");
        button("Toggle simulated network", "toggle-network", () -> {
            offline = !offline;
            home();
        });
        button("Help web view", "open-help", this::help);
        label(permission, "permission-status");
        button("Request notifications", "request-permission", this::requestNotifications);
        button("Sign out", "sign-out", () -> {
            signedIn = false;
            count = 0;
            confirmed = false;
            offline = false;
            login();
        });
    }

    private boolean deviceConnected() {
        ConnectivityManager manager = (ConnectivityManager) getSystemService(CONNECTIVITY_SERVICE);
        return manager.getActiveNetwork() != null;
    }

    private void help() {
        page();
        button("Close help", "close-help", this::home);
        WebView web = new WebView(this);
        if (
            (getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0
        ) WebView.setWebContentsDebuggingEnabled(true);
        body.addView(web, new LinearLayout.LayoutParams(-1, 480));
        web.loadDataWithBaseURL(
            "https://bookcart.invalid/",
            "<html><head><title>BookCart Help</title></head><body><h1 id='bookcart-help-heading'>BookCart Help</h1><p>Offline demo support</p></body></html>",
            "text/html",
            "UTF-8",
            null
        );
    }

    private void requestNotifications() {
        if (Build.VERSION.SDK_INT < 33) {
            permission = "Unsupported";
            home();
            return;
        }
        if (
            checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) ==
            PackageManager.PERMISSION_GRANTED
        ) {
            permission = "Granted";
            home();
            return;
        }
        requestPermissions(new String[] { Manifest.permission.POST_NOTIFICATIONS }, 10);
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(code, permissions, results);
        if (code == 10) {
            permission =
                results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED
                    ? "Granted"
                    : "Denied";
            home();
        }
    }
}

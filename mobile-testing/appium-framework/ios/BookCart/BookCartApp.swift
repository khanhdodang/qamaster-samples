import SwiftUI
import WebKit
import UserNotifications
@main struct BookCartApp: App {
    var body: some Scene { WindowGroup { BookCartView() } }
}
struct BookCartView: View {
    @State private var username = ""
    @State private var password = ""
    @State private var error = false
    @State private var signedIn = false
    @State private var count = 0
    @State private var confirmed = false
    @State private var offline = false
    @State private var help = false
    @State private var permission = "Not requested"
    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                if help {
                    Button("Close help") { help = false }.accessibilityIdentifier("close-help")
                    HelpWebView().frame(height: 240)
                } else if signedIn {
                    Text("BookCart Home").font(.title).accessibilityIdentifier("home-title")
                    Text("Cart items")
                    Text(String(count)).accessibilityIdentifier("cart-count")
                    Button("Add book") { count = 1; confirmed = false }.accessibilityIdentifier("add-book")
                    Button("Checkout") { if count > 0 { count = 0; confirmed = true } }.disabled(count == 0 || offline).accessibilityIdentifier("checkout")
                    if confirmed { Text("Order confirmed").accessibilityIdentifier("order-confirmed") }
                    Text(offline ? "Offline (simulated)" : "Online (simulated)").accessibilityIdentifier("network-status")
                    Button("Toggle simulated network") { offline.toggle() }.accessibilityIdentifier("toggle-network")
                    Button("Help web view") { help = true }.accessibilityIdentifier("open-help")
                    Text(permission).accessibilityIdentifier("permission-status")
                    Button("Request notifications") {
                        UNUserNotificationCenter.current().requestAuthorization(options: [.alert]) { granted, _ in
                            DispatchQueue.main.async { permission = granted ? "Granted" : "Denied" }
                        }
                    }.accessibilityIdentifier("request-permission")
                    Button("Sign out") { signedIn = false; count = 0; confirmed = false; offline = false; username = ""; password = ""; error = false }.accessibilityIdentifier("sign-out")
                } else {
                    Text("BookCart Demo").font(.title)
                    TextField("Username", text: $username).textFieldStyle(.roundedBorder).autocorrectionDisabled().textInputAutocapitalization(.never).accessibilityIdentifier("username")
                    SecureField("Password", text: $password).textFieldStyle(.roundedBorder).accessibilityIdentifier("password")
                    if error { Text("Invalid demo credentials").accessibilityIdentifier("login-error") }
                    Button("Sign in") {
                        if username == "demo" && password == "demo-password" { signedIn = true; error = false } else { error = true }
                    }.accessibilityIdentifier("login")
                }
            }.padding()
        }
    }
}

struct HelpWebView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let web = WKWebView()
        #if DEBUG
        if #available(iOS 16.4, *) { web.isInspectable = true }
        #endif
        web.loadHTMLString("<html><head><title>BookCart Help</title></head><body><h1 id='bookcart-help-heading'>BookCart Help</h1><p>Offline demo support</p></body></html>", baseURL: nil)
        return web
    }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

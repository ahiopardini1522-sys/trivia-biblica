package io.github.ahiopardini.triviabiblica;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.graphics.Color;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.speech.tts.Voice;
import android.util.Base64;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Muestra la app, que viene entera dentro de la APK (carpeta assets/www).
 * Se abre con la misma direccion que la version web, pero los archivos salen de la APK y no de internet:
 * asi funciona sin conexion y los enlaces de salas, retos y amigos sirven en las dos.
 */
public class MainActivity extends Activity {
    static final String HOST = "ahiopardini1522-sys.github.io", RUTA = "/trivia-biblica/", BASE = "https://" + HOST + RUTA;
    private static final int FOTO = 1;

    private WebView web;
    private final ExecutorService red = Executors.newSingleThreadExecutor(); // 6.8.0: pedidos a API.Bible (NTV), uno por vez
    private TextToSpeech voz;
    private volatile boolean vozLista;
    private ValueCallback<Uri[]> fotoPedida;

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        setVolumeControlStream(AudioManager.STREAM_MUSIC);
        voz = new TextToSpeech(this, estado -> {
            if (estado != TextToSpeech.SUCCESS) return;
            vozLista = true;
            voz.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) { }
                @Override public void onDone(String id) { finVoz(id); }
                @Override public void onStop(String id, boolean i) { finVoz(id); }
                @Override public void onError(String id) { finVoz(id); }
            });
            js("window.__vozLista&&__vozLista()");
        });
        // aceleración por hardware: las animaciones de los escenarios van más suaves
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED, WindowManager.LayoutParams.FLAG_HARDWARE_ACCELERATED);
        crearWeb();
        web.loadUrl(BASE + parte(getIntent()));
    }

    private void crearWeb() {
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(11, 21, 54));
        web.setOverScrollMode(View.OVER_SCROLL_NEVER);
        web.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setTextZoom(100); // la app tiene su propio boton de tamano de letra
        web.addJavascriptInterface(new Puente(), "AndroidTB");
        web.setWebViewClient(new Cliente());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
                if (fotoPedida != null) fotoPedida.onReceiveValue(null);
                fotoPedida = cb;
                try {
                    startActivityForResult(new Intent(Intent.ACTION_GET_CONTENT)
                            .addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), FOTO);
                } catch (ActivityNotFoundException e) {
                    fotoPedida = null;
                    return false;
                }
                return true;
            }
        });
        setContentView(web);
    }

    /** Solo se toma lo que va despues del # (sala, reto o amigo). */
    private static String parte(Intent i) {
        Uri u = i == null ? null : i.getData();
        return u != null && HOST.equals(u.getHost()) && u.getEncodedFragment() != null ? "#" + u.getEncodedFragment() : "";
    }

    @Override
    protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        String h = parte(i);
        if (!h.isEmpty()) js("location.hash=" + JSONObject.quote(h));
    }

    private void js(String codigo) {
        runOnUiThread(() -> { if (web != null) web.evaluateJavascript(codigo, null); });
    }

    private void finVoz(String id) { js("window.__vozFin&&__vozFin(" + JSONObject.quote(id) + ")"); }

    @Override
    protected void onActivityResult(int cual, int res, Intent d) {
        if (cual != FOTO || fotoPedida == null) return;
        fotoPedida.onReceiveValue(res == RESULT_OK && d != null && d.getData() != null ? new Uri[]{d.getData()} : null);
        fotoPedida = null;
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.__atras&&window.__atras())", r -> {
            if (!"true".equals(r)) moveTaskToBack(true);
        });
    }

    // en segundo plano se detienen la página y sus relojes (y con ellos el dibujo 3D)
    @Override protected void onPause() { super.onPause(); if (web != null) { web.onPause(); web.pauseTimers(); } }
    @Override protected void onResume() { super.onResume(); if (web != null) { web.resumeTimers(); web.onResume(); } }

    @Override
    protected void onDestroy() {
        if (voz != null) voz.shutdown();
        if (web != null) { WebView w = web; web = null; w.destroy(); }
        super.onDestroy();
    }

    private void abrirAfuera(Uri u) {
        String e = u.getScheme();
        if (!"https".equals(e) && !"http".equals(e) && !"mailto".equals(e)) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u).addCategory(Intent.CATEGORY_BROWSABLE));
        } catch (ActivityNotFoundException x) {
            js("window.toast&&toast('No encontré un navegador para abrir el enlace')");
        }
    }

    private class Cliente extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
            if (r.getUrl().toString().startsWith(BASE)) return false;
            if (r.isForMainFrame()) abrirAfuera(r.getUrl());
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
            Uri u = r.getUrl();
            if (!HOST.equals(u.getHost())) return null; // Firebase y GitHub van por internet
            String p = u.getPath() == null ? "" : u.getPath();
            p = p.startsWith(RUTA) ? p.substring(RUTA.length()) : "?";
            if (p.isEmpty()) p = "index.html";
            Map<String, String> h = new HashMap<>();
            h.put("Cache-Control", "no-cache");
            try {
                if (p.contains("..")) throw new IOException();
                InputStream in = getAssets().open("www/" + p);
                String t = tipo(p);
                return new WebResourceResponse(t, t.startsWith("image") ? null : "utf-8", 200, "OK", h, in);
            } catch (IOException e) {
                return new WebResourceResponse("text/plain", "utf-8", 404, "No encontrado", h, new ByteArrayInputStream(new byte[0]));
            }
        }

        @Override
        public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            // Android cerro la pagina (por ejemplo, por falta de memoria): se suelta el WebView viejo y se vuelve a abrir
            if (web == v) web = null;
            if (v.getParent() instanceof android.view.ViewGroup) ((android.view.ViewGroup) v.getParent()).removeView(v);
            v.destroy();
            recreate();
            return true;
        }
    }

    private static String tipo(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".css")) return "text/css";
        if (p.endsWith(".png")) return "image/png";
        if (p.endsWith(".webmanifest")) return "application/manifest+json";
        return "application/octet-stream";
    }

    /** Lo que la pagina le puede pedir al telefono (ver puente/android.js). */
    private class Puente {
        /* 6.8.0 · NTV por medio de API.Bible. La clave viene del secreto APIBIBLE_KEY de GitHub (BuildConfig.NTV_KEY):
           solo la usa este lado; JavaScript pide una ruta y recibe la respuesta, nunca la clave. */
        @JavascriptInterface
        public boolean ntv() { return BuildConfig.NTV_KEY.length() > 0; }

        @JavascriptInterface
        public void ntvPedir(final String id, final String ruta) {
            if (BuildConfig.NTV_KEY.isEmpty() || id == null || ruta == null || ruta.length() > 400
                    || !ruta.matches("^/v1/bibles[A-Za-z0-9_./?=&,:%-]*$")) { ntvFin(id, 0, "ruta no permitida"); return; }
            red.execute(() -> {
                int st = 0; String cuerpo = "";
                HttpURLConnection c = null;
                try {
                    c = (HttpURLConnection) new URL("https://rest.api.bible" + ruta).openConnection();
                    c.setConnectTimeout(8000);
                    c.setReadTimeout(10000);
                    c.setRequestProperty("api-key", BuildConfig.NTV_KEY);
                    c.setRequestProperty("Accept", "application/json");
                    st = c.getResponseCode();
                    InputStream in = st >= 400 ? c.getErrorStream() : c.getInputStream();
                    if (in != null) {
                        ByteArrayOutputStream o = new ByteArrayOutputStream();
                        byte[] b = new byte[8192]; int n;
                        while ((n = in.read(b)) > 0 && o.size() < 1_500_000) o.write(b, 0, n);
                        in.close();
                        cuerpo = o.toString("UTF-8");
                    }
                } catch (Exception e) {
                    st = 0; // sin respuesta: se avisa el motivo (nunca incluye la clave)
                    cuerpo = "error " + e.getClass().getSimpleName() + ": " + String.valueOf(e.getMessage());
                } finally {
                    if (c != null) c.disconnect();
                }
                ntvFin(id, st, cuerpo);
            });
        }

        private void ntvFin(String id, int st, String cuerpo) {
            js("window.__ntvRes&&__ntvRes(" + JSONObject.quote(id == null ? "" : id) + "," + st + "," + JSONObject.quote(cuerpo) + ")");
        }

        @JavascriptInterface
        public int codigo() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; } catch (Exception e) { return 0; }
        }

        @JavascriptInterface
        public void copiar(String t) {
            runOnUiThread(() -> ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE))
                    .setPrimaryClip(ClipData.newPlainText("Trivia Bíblica", t)));
        }

        // 6.9.0: modo reunión en la tele: el celular de costado mientras dure; al salir vuelve a quedar derecho
        @JavascriptInterface
        public void girar(final boolean deCostado) {
            runOnUiThread(() -> setRequestedOrientation(deCostado ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_PORTRAIT));
        }

        @JavascriptInterface
        public void despierta(boolean si) {
            runOnUiThread(() -> {
                if (si) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        @SuppressWarnings("deprecation")
        @JavascriptInterface
        public void barras(String color, boolean oscuro) {
            runOnUiThread(() -> {
                try {
                    int c = Color.parseColor(color);
                    Window w = getWindow();
                    w.setStatusBarColor(c);
                    if (android.os.Build.VERSION.SDK_INT >= 26 || oscuro) w.setNavigationBarColor(c);
                    int f = 0;
                    if (!oscuro) {
                        f = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
                        if (android.os.Build.VERSION.SDK_INT >= 26) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                    }
                    w.getDecorView().setSystemUiVisibility(f);
                } catch (IllegalArgumentException ignored) { }
            });
        }

        @JavascriptInterface
        public boolean compartir(String texto, String datos, String nombre, String mime) {
            Intent i = new Intent(Intent.ACTION_SEND).setType("text/plain");
            if (texto != null && !texto.isEmpty()) i.putExtra(Intent.EXTRA_TEXT, texto);
            if (datos != null && !datos.isEmpty()) {
                try {
                    File dir = new File(getCacheDir(), "compartir");
                    dir.mkdirs();
                    File f = new File(dir, nombre.replaceAll("[^A-Za-z0-9._-]", "_"));
                    try (FileOutputStream o = new FileOutputStream(f)) { o.write(Base64.decode(datos, Base64.DEFAULT)); }
                    Uri u = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".archivos", f);
                    i.setType(mime).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    i.setClipData(ClipData.newRawUri("", u));
                } catch (IOException | IllegalArgumentException e) {
                    return false;
                }
            }
            runOnUiThread(() -> startActivity(Intent.createChooser(i, "Compartir")));
            return true;
        }

        @JavascriptInterface
        public String voces() {
            JSONArray a = new JSONArray();
            if (!vozLista) return a.toString();
            try {
                for (Voice v : voz.getVoices()) {
                    if (!"es".equals(v.getLocale().getLanguage()) && !"spa".equals(v.getLocale().getLanguage())) continue;
                    if (v.isNetworkConnectionRequired() || v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
                    a.put(new JSONObject().put("name", v.getName()).put("lang", v.getLocale().toLanguageTag()));
                }
            } catch (Exception ignored) { } // algunos motores de voz fallan al dar la lista: se usa la voz por defecto
            return a.toString();
        }

        @JavascriptInterface
        public boolean decir(String id, String texto, String idioma, String nombre, float vel, float tono) {
            if (!vozLista) return false;
            try {
                voz.setLanguage(Locale.forLanguageTag(idioma));
                if (!nombre.isEmpty()) for (Voice v : voz.getVoices()) if (v.getName().equals(nombre)) { voz.setVoice(v); break; }
            } catch (Exception ignored) { }
            voz.setSpeechRate(vel);
            voz.setPitch(tono);
            return voz.speak(texto, TextToSpeech.QUEUE_FLUSH, null, id) == TextToSpeech.SUCCESS;
        }

        @JavascriptInterface
        public void callar() { if (vozLista) voz.stop(); }
    }
}

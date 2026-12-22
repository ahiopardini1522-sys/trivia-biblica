# Lo que la página llama desde JavaScript no se puede renombrar ni borrar.
-keepclassmembers class * { @android.webkit.JavascriptInterface <methods>; }
-keep class io.github.ahiopardini.triviabiblica.MainActivity$Puente { *; }
-keepclassmembers class * extends android.webkit.WebViewClient {
    public void onRenderProcessGone(android.webkit.WebView, android.webkit.RenderProcessGoneDetail);
    public android.webkit.WebResourceResponse shouldInterceptRequest(android.webkit.WebView, android.webkit.WebResourceRequest);
}
-keepattributes JavascriptInterface

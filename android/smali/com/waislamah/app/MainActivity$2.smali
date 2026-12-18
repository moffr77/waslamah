.class Lcom/waislamah/app/MainActivity$2;
.super Landroid/webkit/WebViewClient;
.source "MainActivity.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/MainActivity;->onCreate(Landroid/os/Bundle;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/waislamah/app/MainActivity;


# direct methods
.method constructor <init>(Lcom/waislamah/app/MainActivity;)V
    .locals 0

    .line 103
    iput-object p1, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-direct {p0}, Landroid/webkit/WebViewClient;-><init>()V

    return-void
.end method


# virtual methods
.method public onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V
    .locals 1

    .line 148
    invoke-super {p0, p1, p2}, Landroid/webkit/WebViewClient;->onPageFinished(Landroid/webkit/WebView;Ljava/lang/String;)V

    .line 149
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p1}, Lcom/waislamah/app/MainActivity;->access$500(Lcom/waislamah/app/MainActivity;)Ljava/lang/String;

    move-result-object p1

    if-eqz p1, :cond_0

    iget-object p1, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p1}, Lcom/waislamah/app/MainActivity;->access$500(Lcom/waislamah/app/MainActivity;)Ljava/lang/String;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/String;->isEmpty()Z

    move-result p1

    if-nez p1, :cond_0

    iget-object p1, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p1}, Lcom/waislamah/app/MainActivity;->access$500(Lcom/waislamah/app/MainActivity;)Ljava/lang/String;

    move-result-object p2

    invoke-static {p1, p2}, Lcom/waislamah/app/MainActivity;->access$600(Lcom/waislamah/app/MainActivity;Ljava/lang/String;)V

    .line 151
    :cond_0
    :try_start_0
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p1}, Lcom/waislamah/app/PrayerScheduler;->reschedule(Landroid/content/Context;)I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 154
    goto :goto_0

    .line 152
    :catch_0
    move-exception p1

    .line 153
    const-string p2, "Waislamah"

    const-string v0, "schedule on load failed"

    invoke-static {p2, v0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 155
    :goto_0
    return-void
.end method

.method public onReceivedError(Landroid/webkit/WebView;ILjava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 137
    invoke-super {p0, p1, p2, p3, p4}, Landroid/webkit/WebViewClient;->onReceivedError(Landroid/webkit/WebView;ILjava/lang/String;Ljava/lang/String;)V

    .line 139
    iget-object p3, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p3}, Lcom/waislamah/app/MainActivity;->access$400(Lcom/waislamah/app/MainActivity;)Z

    move-result p3

    if-nez p3, :cond_0

    .line 140
    iget-object p3, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    const/4 p4, 0x1

    invoke-static {p3, p4}, Lcom/waislamah/app/MainActivity;->access$402(Lcom/waislamah/app/MainActivity;Z)Z

    .line 141
    new-instance p3, Ljava/lang/StringBuilder;

    invoke-direct {p3}, Ljava/lang/StringBuilder;-><init>()V

    const-string p4, "asset origin failed ("

    invoke-virtual {p3, p4}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p3

    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    move-result-object p2

    const-string p3, "), falling back to file://"

    invoke-virtual {p2, p3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p2

    invoke-virtual {p2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p2

    const-string p3, "Waislamah"

    invoke-static {p3, p2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I

    .line 142
    const-string p2, "file:///android_asset/www/index.html"

    invoke-virtual {p1, p2}, Landroid/webkit/WebView;->loadUrl(Ljava/lang/String;)V

    .line 144
    :cond_0
    return-void
.end method

.method public shouldInterceptRequest(Landroid/webkit/WebView;Landroid/webkit/WebResourceRequest;)Landroid/webkit/WebResourceResponse;
    .locals 3

    .line 123
    const/4 p1, 0x0

    :try_start_0
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getUrl()Landroid/net/Uri;

    move-result-object v0

    .line 124
    if-eqz v0, :cond_1

    const-string v1, "waslamah.local"

    invoke-virtual {v0}, Landroid/net/Uri;->getHost()Ljava/lang/String;

    move-result-object v2

    invoke-virtual {v1, v2}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v1

    if-eqz v1, :cond_1

    .line 125
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getRequestHeaders()Ljava/util/Map;

    move-result-object v1

    if-nez v1, :cond_0

    move-object p2, p1

    goto :goto_0

    .line 126
    :cond_0
    invoke-interface {p2}, Landroid/webkit/WebResourceRequest;->getRequestHeaders()Ljava/util/Map;

    move-result-object p2

    const-string v1, "Range"

    invoke-interface {p2, v1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    move-result-object p2

    check-cast p2, Ljava/lang/String;

    .line 127
    :goto_0
    iget-object v1, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v1}, Lcom/waislamah/app/MainActivity;->access$300(Lcom/waislamah/app/MainActivity;)Lcom/waislamah/app/AssetServer;

    move-result-object v1

    invoke-virtual {v0}, Landroid/net/Uri;->toString()Ljava/lang/String;

    move-result-object v0

    invoke-virtual {v1, v0, p2}, Lcom/waislamah/app/AssetServer;->serve(Ljava/lang/String;Ljava/lang/String;)Landroid/webkit/WebResourceResponse;

    move-result-object p1
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    return-object p1

    .line 131
    :cond_1
    goto :goto_1

    .line 129
    :catch_0
    move-exception p2

    .line 130
    const-string v0, "Waislamah"

    const-string v1, "asset request failed"

    invoke-static {v0, v1, p2}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 132
    :goto_1
    return-object p1
.end method

.method public shouldOverrideUrlLoading(Landroid/webkit/WebView;Ljava/lang/String;)Z
    .locals 3

    .line 106
    const/4 p1, 0x1

    if-nez p2, :cond_0

    return p1

    .line 107
    :cond_0
    const-string v0, "file://"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_4

    const-string v0, "about:"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_4

    const-string v0, "data:"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_4

    .line 108
    const-string v0, "javascript:"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_4

    const-string v0, "https://waslamah.local"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_1

    goto :goto_1

    .line 111
    :cond_1
    const-string v0, "http://"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-nez v0, :cond_2

    const-string v0, "https://"

    invoke-virtual {p2, v0}, Ljava/lang/String;->startsWith(Ljava/lang/String;)Z

    move-result v0

    if-eqz v0, :cond_3

    .line 113
    :cond_2
    :try_start_0
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$2;->this$0:Lcom/waislamah/app/MainActivity;

    new-instance v1, Landroid/content/Intent;

    const-string v2, "android.intent.action.VIEW"

    invoke-static {p2}, Landroid/net/Uri;->parse(Ljava/lang/String;)Landroid/net/Uri;

    move-result-object p2

    invoke-direct {v1, v2, p2}, Landroid/content/Intent;-><init>(Ljava/lang/String;Landroid/net/Uri;)V

    invoke-virtual {v0, v1}, Lcom/waislamah/app/MainActivity;->startActivity(Landroid/content/Intent;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 115
    goto :goto_0

    .line 114
    :catch_0
    move-exception p2

    .line 117
    :cond_3
    :goto_0
    return p1

    .line 109
    :cond_4
    :goto_1
    const/4 p1, 0x0

    return p1
.end method

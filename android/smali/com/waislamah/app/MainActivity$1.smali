.class Lcom/waislamah/app/MainActivity$1;
.super Landroid/webkit/WebChromeClient;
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

    .line 88
    iput-object p1, p0, Lcom/waislamah/app/MainActivity$1;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-direct {p0}, Landroid/webkit/WebChromeClient;-><init>()V

    return-void
.end method


# virtual methods
.method public onGeolocationPermissionsShowPrompt(Ljava/lang/String;Landroid/webkit/GeolocationPermissions$Callback;)V
    .locals 1

    .line 91
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$1;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/MainActivity;->access$000(Lcom/waislamah/app/MainActivity;)Z

    move-result v0

    if-eqz v0, :cond_0

    .line 92
    const/4 v0, 0x1

    invoke-interface {p2, p1, v0, v0}, Landroid/webkit/GeolocationPermissions$Callback;->invoke(Ljava/lang/String;ZZ)V

    goto :goto_0

    .line 94
    :cond_0
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$1;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0, p2}, Lcom/waislamah/app/MainActivity;->access$102(Lcom/waislamah/app/MainActivity;Landroid/webkit/GeolocationPermissions$Callback;)Landroid/webkit/GeolocationPermissions$Callback;

    .line 95
    iget-object p2, p0, Lcom/waislamah/app/MainActivity$1;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {p2, p1}, Lcom/waislamah/app/MainActivity;->access$202(Lcom/waislamah/app/MainActivity;Ljava/lang/String;)Ljava/lang/String;

    .line 96
    iget-object p1, p0, Lcom/waislamah/app/MainActivity$1;->this$0:Lcom/waislamah/app/MainActivity;

    const-string p2, "android.permission.ACCESS_FINE_LOCATION"

    const-string v0, "android.permission.ACCESS_COARSE_LOCATION"

    filled-new-array {p2, v0}, [Ljava/lang/String;

    move-result-object p2

    const/16 v0, 0xb

    invoke-virtual {p1, p2, v0}, Lcom/waislamah/app/MainActivity;->requestPermissions([Ljava/lang/String;I)V

    .line 100
    :goto_0
    return-void
.end method

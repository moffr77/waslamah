.class Lcom/waislamah/app/MainActivity$3;
.super Ljava/lang/Object;
.source "MainActivity.java"

# interfaces
.implements Ljava/lang/Runnable;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/MainActivity;->onResume()V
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

    .line 175
    iput-object p1, p0, Lcom/waislamah/app/MainActivity$3;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public run()V
    .locals 3

    .line 178
    :try_start_0
    iget-object v0, p0, Lcom/waislamah/app/MainActivity$3;->this$0:Lcom/waislamah/app/MainActivity;

    invoke-static {v0}, Lcom/waislamah/app/MainActivity;->access$700(Lcom/waislamah/app/MainActivity;)Landroid/webkit/WebView;

    move-result-object v0

    const-string v1, "(function(){try{if(window.__wsResync)window.__wsResync();}catch(e){}})()"

    const/4 v2, 0x0

    invoke-virtual {v0, v1, v2}, Landroid/webkit/WebView;->evaluateJavascript(Ljava/lang/String;Landroid/webkit/ValueCallback;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 181
    goto :goto_0

    .line 180
    :catch_0
    move-exception v0

    .line 182
    :goto_0
    return-void
.end method

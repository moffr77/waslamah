.class Lcom/waislamah/app/PlaybackService$2;
.super Landroid/media/session/MediaSession$Callback;
.source "PlaybackService.java"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/PlaybackService;->onCreate()V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x0
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/waislamah/app/PlaybackService;


# direct methods
.method constructor <init>(Lcom/waislamah/app/PlaybackService;)V
    .locals 0

    .line 86
    iput-object p1, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-direct {p0}, Landroid/media/session/MediaSession$Callback;-><init>()V

    return-void
.end method


# virtual methods
.method public onPause()V
    .locals 2

    .line 91
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    const/4 v1, 0x0

    invoke-static {v0, v1}, Lcom/waislamah/app/PlaybackService;->access$102(Lcom/waislamah/app/PlaybackService;Z)Z

    const-string v0, "window.__ws&&window.__ws.pause()"

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    iget-object v0, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->access$200(Lcom/waislamah/app/PlaybackService;)V

    .line 92
    return-void
.end method

.method public onPlay()V
    .locals 2

    .line 88
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->access$000(Lcom/waislamah/app/PlaybackService;)Z

    move-result v0

    if-eqz v0, :cond_0

    iget-object v0, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    const/4 v1, 0x1

    invoke-static {v0, v1}, Lcom/waislamah/app/PlaybackService;->access$102(Lcom/waislamah/app/PlaybackService;Z)Z

    const-string v0, "window.__ws&&window.__ws.play()"

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    iget-object v0, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->access$200(Lcom/waislamah/app/PlaybackService;)V

    .line 89
    :cond_0
    return-void
.end method

.method public onSeekTo(J)V
    .locals 2

    .line 98
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-static {v0, p1, p2}, Lcom/waislamah/app/PlaybackService;->access$302(Lcom/waislamah/app/PlaybackService;J)J

    .line 99
    new-instance v0, Ljava/lang/StringBuilder;

    invoke-direct {v0}, Ljava/lang/StringBuilder;-><init>()V

    const-string v1, "window.__ws&&window.__ws.seek("

    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object v0

    invoke-virtual {v0, p1, p2}, Ljava/lang/StringBuilder;->append(J)Ljava/lang/StringBuilder;

    move-result-object p1

    const-string p2, ")"

    invoke-virtual {p1, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    move-result-object p1

    invoke-virtual {p1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    move-result-object p1

    invoke-static {p1}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    .line 100
    iget-object p1, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-static {p1}, Lcom/waislamah/app/PlaybackService;->access$200(Lcom/waislamah/app/PlaybackService;)V

    .line 101
    return-void
.end method

.method public onStop()V
    .locals 1

    .line 94
    const-string v0, "window.__ws&&window.__ws.pause()"

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    .line 95
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService$2;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-virtual {v0}, Lcom/waislamah/app/PlaybackService;->stopSelf()V

    .line 96
    return-void
.end method

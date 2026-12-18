.class Lcom/waislamah/app/PlaybackService$3;
.super Ljava/lang/Object;
.source "PlaybackService.java"

# interfaces
.implements Landroid/media/AudioManager$OnAudioFocusChangeListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/waislamah/app/PlaybackService;->requestFocus()Z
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

    .line 130
    iput-object p1, p0, Lcom/waislamah/app/PlaybackService$3;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public onAudioFocusChange(I)V
    .locals 1

    .line 132
    const/4 v0, -0x1

    if-eq p1, v0, :cond_0

    const/4 v0, -0x2

    if-ne p1, v0, :cond_1

    .line 133
    :cond_0
    iget-object p1, p0, Lcom/waislamah/app/PlaybackService$3;->this$0:Lcom/waislamah/app/PlaybackService;

    const/4 v0, 0x0

    invoke-static {p1, v0}, Lcom/waislamah/app/PlaybackService;->access$102(Lcom/waislamah/app/PlaybackService;Z)Z

    .line 134
    iget-object p1, p0, Lcom/waislamah/app/PlaybackService$3;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-static {p1, v0}, Lcom/waislamah/app/PlaybackService;->access$402(Lcom/waislamah/app/PlaybackService;Z)Z

    .line 135
    const-string p1, "window.__ws&&window.__ws.pause()"

    invoke-static {p1}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    .line 136
    iget-object p1, p0, Lcom/waislamah/app/PlaybackService$3;->this$0:Lcom/waislamah/app/PlaybackService;

    invoke-static {p1}, Lcom/waislamah/app/PlaybackService;->access$200(Lcom/waislamah/app/PlaybackService;)V

    .line 138
    :cond_1
    return-void
.end method

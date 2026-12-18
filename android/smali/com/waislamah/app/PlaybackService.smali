.class public Lcom/waislamah/app/PlaybackService;
.super Landroid/app/Service;
.source "PlaybackService.java"


# static fields
.field static final ACTION_PAUSE:Ljava/lang/String; = "com.waislamah.app.PLAYBACK_PAUSE"

.field static final ACTION_PLAY:Ljava/lang/String; = "com.waislamah.app.PLAYBACK_PLAY"

.field static final ACTION_PROGRESS:Ljava/lang/String; = "com.waislamah.app.PLAYBACK_PROGRESS"

.field static final ACTION_START:Ljava/lang/String; = "com.waislamah.app.PLAYBACK_START"

.field static final ACTION_STOP:Ljava/lang/String; = "com.waislamah.app.PLAYBACK_STOP"

.field static final ACTION_TOGGLE:Ljava/lang/String; = "com.waislamah.app.PLAYBACK_TOGGLE"

.field static final CH:Ljava/lang/String; = "playback"

.field static final EXTRA_DURATION:Ljava/lang/String; = "duration"

.field static final EXTRA_PLAYING:Ljava/lang/String; = "playing"

.field static final EXTRA_POSITION:Ljava/lang/String; = "position"

.field static final EXTRA_SUB:Ljava/lang/String; = "sub"

.field static final EXTRA_TITLE:Ljava/lang/String; = "title"

.field static final NOTIF_ID:I = 0x3ea

.field private static webViewRef:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/webkit/WebView;",
            ">;"
        }
    .end annotation
.end field


# instance fields
.field private audio:Landroid/media/AudioManager;

.field private duration:J

.field private focusRequest:Ljava/lang/Object;

.field private hasFocus:Z

.field private playing:Z

.field private position:J

.field private session:Landroid/media/session/MediaSession;

.field private sub:Ljava/lang/String;

.field private title:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 49
    new-instance v0, Ljava/lang/ref/WeakReference;

    const/4 v1, 0x0

    invoke-direct {v0, v1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    sput-object v0, Lcom/waislamah/app/PlaybackService;->webViewRef:Ljava/lang/ref/WeakReference;

    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 31
    invoke-direct {p0}, Landroid/app/Service;-><init>()V

    .line 56
    const-string v0, "\u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064a\u0645"

    iput-object v0, p0, Lcom/waislamah/app/PlaybackService;->title:Ljava/lang/String;

    .line 57
    const-string v0, "\u0648\u0627\u0633\u0644\u0627\u0645\u0627\u0647"

    iput-object v0, p0, Lcom/waislamah/app/PlaybackService;->sub:Ljava/lang/String;

    return-void
.end method

.method private abandonFocus()V
    .locals 2

    .line 159
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->audio:Landroid/media/AudioManager;

    if-eqz v0, :cond_2

    iget-boolean v0, p0, Lcom/waislamah/app/PlaybackService;->hasFocus:Z

    if-nez v0, :cond_0

    goto :goto_1

    .line 160
    :cond_0
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1a

    if-lt v0, v1, :cond_1

    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->focusRequest:Ljava/lang/Object;

    instance-of v1, v0, Landroid/media/AudioFocusRequest;

    if-eqz v1, :cond_1

    .line 161
    iget-object v1, p0, Lcom/waislamah/app/PlaybackService;->audio:Landroid/media/AudioManager;

    check-cast v0, Landroid/media/AudioFocusRequest;

    invoke-virtual {v1, v0}, Landroid/media/AudioManager;->abandonAudioFocusRequest(Landroid/media/AudioFocusRequest;)I

    goto :goto_0

    .line 163
    :cond_1
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->audio:Landroid/media/AudioManager;

    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/media/AudioManager;->abandonAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;)I

    .line 165
    :goto_0
    const/4 v0, 0x0

    iput-boolean v0, p0, Lcom/waislamah/app/PlaybackService;->hasFocus:Z

    .line 166
    return-void

    .line 159
    :cond_2
    :goto_1
    return-void
.end method

.method static synthetic access$000(Lcom/waislamah/app/PlaybackService;)Z
    .locals 0

    .line 31
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->requestFocus()Z

    move-result p0

    return p0
.end method

.method static synthetic access$102(Lcom/waislamah/app/PlaybackService;Z)Z
    .locals 0

    .line 31
    iput-boolean p1, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    return p1
.end method

.method static synthetic access$200(Lcom/waislamah/app/PlaybackService;)V
    .locals 0

    .line 31
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->publish()V

    return-void
.end method

.method static synthetic access$302(Lcom/waislamah/app/PlaybackService;J)J
    .locals 0

    .line 31
    iput-wide p1, p0, Lcom/waislamah/app/PlaybackService;->position:J

    return-wide p1
.end method

.method static synthetic access$402(Lcom/waislamah/app/PlaybackService;Z)Z
    .locals 0

    .line 31
    iput-boolean p1, p0, Lcom/waislamah/app/PlaybackService;->hasFocus:Z

    return p1
.end method

.method public static bind(Landroid/webkit/WebView;)V
    .locals 1

    .line 62
    new-instance v0, Ljava/lang/ref/WeakReference;

    invoke-direct {v0, p0}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    sput-object v0, Lcom/waislamah/app/PlaybackService;->webViewRef:Ljava/lang/ref/WeakReference;

    .line 63
    return-void
.end method

.method private buildNotification()Landroid/app/Notification;
    .locals 8

    .line 252
    nop

    .line 253
    nop

    .line 255
    new-instance v0, Landroid/content/Intent;

    const-class v1, Lcom/waislamah/app/MainActivity;

    invoke-direct {v0, p0, v1}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    .line 256
    const/high16 v1, 0x14000000

    invoke-virtual {v0, v1}, Landroid/content/Intent;->setFlags(I)Landroid/content/Intent;

    .line 257
    const/16 v1, 0x38e

    const/high16 v2, 0xc000000

    invoke-static {p0, v1, v0, v2}, Landroid/app/PendingIntent;->getActivity(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v0

    .line 259
    new-instance v1, Landroid/content/Intent;

    const-class v3, Lcom/waislamah/app/PlaybackService;

    invoke-direct {v1, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v4, "com.waislamah.app.PLAYBACK_TOGGLE"

    invoke-virtual {v1, v4}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object v1

    .line 260
    const/16 v4, 0x38f

    invoke-static {p0, v4, v1, v2}, Landroid/app/PendingIntent;->getService(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v1

    .line 261
    new-instance v4, Landroid/content/Intent;

    invoke-direct {v4, p0, v3}, Landroid/content/Intent;-><init>(Landroid/content/Context;Ljava/lang/Class;)V

    const-string v3, "com.waislamah.app.PLAYBACK_STOP"

    invoke-virtual {v4, v3}, Landroid/content/Intent;->setAction(Ljava/lang/String;)Landroid/content/Intent;

    move-result-object v3

    .line 262
    const/16 v4, 0x390

    invoke-static {p0, v4, v3, v2}, Landroid/app/PendingIntent;->getService(Landroid/content/Context;ILandroid/content/Intent;I)Landroid/app/PendingIntent;

    move-result-object v2

    .line 265
    sget v3, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v4, 0x1a

    if-lt v3, v4, :cond_0

    new-instance v3, Landroid/app/Notification$Builder;

    const-string v4, "playback"

    invoke-direct {v3, p0, v4}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    goto :goto_0

    .line 267
    :cond_0
    new-instance v3, Landroid/app/Notification$Builder;

    invoke-direct {v3, p0}, Landroid/app/Notification$Builder;-><init>(Landroid/content/Context;)V

    .line 268
    const/4 v4, -0x1

    invoke-virtual {v3, v4}, Landroid/app/Notification$Builder;->setPriority(I)Landroid/app/Notification$Builder;

    .line 270
    :goto_0
    const v4, 0x7f020001

    invoke-virtual {v3, v4}, Landroid/app/Notification$Builder;->setSmallIcon(I)Landroid/app/Notification$Builder;

    move-result-object v4

    iget-object v5, p0, Lcom/waislamah/app/PlaybackService;->title:Ljava/lang/String;

    .line 271
    invoke-virtual {v4, v5}, Landroid/app/Notification$Builder;->setContentTitle(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    move-result-object v4

    iget-object v5, p0, Lcom/waislamah/app/PlaybackService;->sub:Ljava/lang/String;

    .line 272
    invoke-virtual {v4, v5}, Landroid/app/Notification$Builder;->setContentText(Ljava/lang/CharSequence;)Landroid/app/Notification$Builder;

    move-result-object v4

    .line 273
    invoke-virtual {v4, v0}, Landroid/app/Notification$Builder;->setContentIntent(Landroid/app/PendingIntent;)Landroid/app/Notification$Builder;

    move-result-object v0

    iget-boolean v4, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    .line 274
    invoke-virtual {v0, v4}, Landroid/app/Notification$Builder;->setOngoing(Z)Landroid/app/Notification$Builder;

    move-result-object v0

    .line 275
    const/4 v4, 0x1

    invoke-virtual {v0, v4}, Landroid/app/Notification$Builder;->setVisibility(I)Landroid/app/Notification$Builder;

    move-result-object v0

    .line 276
    const-string v5, "transport"

    invoke-virtual {v0, v5}, Landroid/app/Notification$Builder;->setCategory(Ljava/lang/String;)Landroid/app/Notification$Builder;

    move-result-object v0

    new-instance v5, Landroid/app/Notification$Action$Builder;

    .line 278
    iget-boolean v6, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    if-eqz v6, :cond_1

    const v7, 0x1080023

    goto :goto_1

    :cond_1
    const v7, 0x1080024

    .line 279
    :goto_1
    if-eqz v6, :cond_2

    const-string v6, "\u0625\u064a\u0642\u0627\u0641 \u0645\u0624\u0642\u062a"

    goto :goto_2

    :cond_2
    const-string v6, "\u062a\u0634\u063a\u064a\u0644"

    :goto_2
    invoke-direct {v5, v7, v6, v1}, Landroid/app/Notification$Action$Builder;-><init>(ILjava/lang/CharSequence;Landroid/app/PendingIntent;)V

    invoke-virtual {v5}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    move-result-object v1

    .line 277
    invoke-virtual {v0, v1}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    move-result-object v0

    new-instance v1, Landroid/app/Notification$Action$Builder;

    const v5, 0x1080038

    const-string v6, "\u0625\u063a\u0644\u0627\u0642"

    invoke-direct {v1, v5, v6, v2}, Landroid/app/Notification$Action$Builder;-><init>(ILjava/lang/CharSequence;Landroid/app/PendingIntent;)V

    .line 281
    invoke-virtual {v1}, Landroid/app/Notification$Action$Builder;->build()Landroid/app/Notification$Action;

    move-result-object v1

    .line 280
    invoke-virtual {v0, v1}, Landroid/app/Notification$Builder;->addAction(Landroid/app/Notification$Action;)Landroid/app/Notification$Builder;

    .line 283
    nop

    .line 284
    new-instance v0, Landroid/app/Notification$MediaStyle;

    invoke-direct {v0}, Landroid/app/Notification$MediaStyle;-><init>()V

    iget-object v1, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    .line 285
    invoke-virtual {v1}, Landroid/media/session/MediaSession;->getSessionToken()Landroid/media/session/MediaSession$Token;

    move-result-object v1

    invoke-virtual {v0, v1}, Landroid/app/Notification$MediaStyle;->setMediaSession(Landroid/media/session/MediaSession$Token;)Landroid/app/Notification$MediaStyle;

    move-result-object v0

    const/4 v1, 0x0

    filled-new-array {v1, v4}, [I

    move-result-object v1

    .line 286
    invoke-virtual {v0, v1}, Landroid/app/Notification$MediaStyle;->setShowActionsInCompactView([I)Landroid/app/Notification$MediaStyle;

    move-result-object v0

    .line 287
    invoke-virtual {v3, v0}, Landroid/app/Notification$Builder;->setStyle(Landroid/app/Notification$Style;)Landroid/app/Notification$Builder;

    .line 289
    invoke-virtual {v3}, Landroid/app/Notification$Builder;->build()Landroid/app/Notification;

    move-result-object v0

    return-object v0
.end method

.method private ensureChannel()V
    .locals 5

    .line 108
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x1a

    if-ge v0, v1, :cond_0

    return-void

    .line 109
    :cond_0
    const-string v0, "notification"

    invoke-virtual {p0, v0}, Lcom/waislamah/app/PlaybackService;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/NotificationManager;

    .line 110
    if-nez v0, :cond_1

    return-void

    .line 111
    :cond_1
    const-string v1, "playback"

    invoke-virtual {v0, v1}, Landroid/app/NotificationManager;->getNotificationChannel(Ljava/lang/String;)Landroid/app/NotificationChannel;

    move-result-object v2

    if-nez v2, :cond_2

    .line 112
    new-instance v2, Landroid/app/NotificationChannel;

    const-string v3, "\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u062a\u0644\u0627\u0648\u0629"

    const/4 v4, 0x2

    invoke-direct {v2, v1, v3, v4}, Landroid/app/NotificationChannel;-><init>(Ljava/lang/String;Ljava/lang/CharSequence;I)V

    .line 113
    const-string v1, "\u0623\u0632\u0631\u0627\u0631 \u0627\u0644\u062a\u062d\u0643\u0645 \u0641\u064a \u062a\u0644\u0627\u0648\u0629 \u0627\u0644\u0642\u0631\u0622\u0646"

    invoke-virtual {v2, v1}, Landroid/app/NotificationChannel;->setDescription(Ljava/lang/String;)V

    .line 114
    const/4 v1, 0x0

    invoke-virtual {v2, v1, v1}, Landroid/app/NotificationChannel;->setSound(Landroid/net/Uri;Landroid/media/AudioAttributes;)V

    .line 115
    const/4 v1, 0x0

    invoke-virtual {v2, v1}, Landroid/app/NotificationChannel;->setShowBadge(Z)V

    .line 116
    invoke-virtual {v0, v2}, Landroid/app/NotificationManager;->createNotificationChannel(Landroid/app/NotificationChannel;)V

    .line 118
    :cond_2
    return-void
.end method

.method static js(Ljava/lang/String;)V
    .locals 3

    .line 67
    sget-object v0, Lcom/waislamah/app/PlaybackService;->webViewRef:Ljava/lang/ref/WeakReference;

    invoke-virtual {v0}, Ljava/lang/ref/WeakReference;->get()Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/webkit/WebView;

    .line 68
    if-nez v0, :cond_0

    return-void

    .line 69
    :cond_0
    new-instance v1, Landroid/os/Handler;

    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    move-result-object v2

    invoke-direct {v1, v2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    new-instance v2, Lcom/waislamah/app/PlaybackService$1;

    invoke-direct {v2, v0, p0}, Lcom/waislamah/app/PlaybackService$1;-><init>(Landroid/webkit/WebView;Ljava/lang/String;)V

    invoke-virtual {v1, v2}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 78
    return-void
.end method

.method private publish()V
    .locals 6

    .line 232
    :try_start_0
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    new-instance v1, Landroid/media/MediaMetadata$Builder;

    invoke-direct {v1}, Landroid/media/MediaMetadata$Builder;-><init>()V

    const-string v2, "android.media.metadata.TITLE"

    iget-object v3, p0, Lcom/waislamah/app/PlaybackService;->title:Ljava/lang/String;

    .line 233
    invoke-virtual {v1, v2, v3}, Landroid/media/MediaMetadata$Builder;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/media/MediaMetadata$Builder;

    move-result-object v1

    const-string v2, "android.media.metadata.ARTIST"

    iget-object v3, p0, Lcom/waislamah/app/PlaybackService;->sub:Ljava/lang/String;

    .line 234
    invoke-virtual {v1, v2, v3}, Landroid/media/MediaMetadata$Builder;->putString(Ljava/lang/String;Ljava/lang/String;)Landroid/media/MediaMetadata$Builder;

    move-result-object v1

    const-string v2, "android.media.metadata.DURATION"

    iget-wide v3, p0, Lcom/waislamah/app/PlaybackService;->duration:J

    .line 235
    invoke-virtual {v1, v2, v3, v4}, Landroid/media/MediaMetadata$Builder;->putLong(Ljava/lang/String;J)Landroid/media/MediaMetadata$Builder;

    move-result-object v1

    .line 236
    invoke-virtual {v1}, Landroid/media/MediaMetadata$Builder;->build()Landroid/media/MediaMetadata;

    move-result-object v1

    .line 232
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setMetadata(Landroid/media/MediaMetadata;)V

    .line 237
    nop

    .line 240
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    new-instance v1, Landroid/media/session/PlaybackState$Builder;

    invoke-direct {v1}, Landroid/media/session/PlaybackState$Builder;-><init>()V

    .line 241
    const-wide/16 v2, 0x307

    invoke-virtual {v1, v2, v3}, Landroid/media/session/PlaybackState$Builder;->setActions(J)Landroid/media/session/PlaybackState$Builder;

    move-result-object v1

    .line 242
    iget-boolean v2, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    if-eqz v2, :cond_0

    const/4 v3, 0x3

    goto :goto_0

    :cond_0
    const/4 v3, 0x2

    :goto_0
    iget-wide v4, p0, Lcom/waislamah/app/PlaybackService;->position:J

    if-eqz v2, :cond_1

    const/high16 v2, 0x3f800000    # 1.0f

    goto :goto_1

    :cond_1
    const/4 v2, 0x0

    :goto_1
    invoke-virtual {v1, v3, v4, v5, v2}, Landroid/media/session/PlaybackState$Builder;->setState(IJF)Landroid/media/session/PlaybackState$Builder;

    move-result-object v1

    .line 243
    invoke-virtual {v1}, Landroid/media/session/PlaybackState$Builder;->build()Landroid/media/session/PlaybackState;

    move-result-object v1

    .line 240
    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setPlaybackState(Landroid/media/session/PlaybackState;)V

    .line 244
    const-string v0, "notification"

    invoke-virtual {p0, v0}, Lcom/waislamah/app/PlaybackService;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/app/NotificationManager;

    .line 245
    if-eqz v0, :cond_2

    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->buildNotification()Landroid/app/Notification;

    move-result-object v1

    const/16 v2, 0x3ea

    invoke-virtual {v0, v2, v1}, Landroid/app/NotificationManager;->notify(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 248
    :cond_2
    goto :goto_2

    .line 246
    :catch_0
    move-exception v0

    .line 247
    const-string v1, "Waislamah"

    const-string v2, "publish failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 249
    :goto_2
    return-void
.end method

.method private requestFocus()Z
    .locals 5

    .line 121
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->audio:Landroid/media/AudioManager;

    const/4 v1, 0x1

    if-nez v0, :cond_0

    return v1

    .line 122
    :cond_0
    iget-boolean v0, p0, Lcom/waislamah/app/PlaybackService;->hasFocus:Z

    if-eqz v0, :cond_1

    return v1

    .line 123
    :cond_1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1a

    const/4 v3, 0x0

    if-lt v0, v2, :cond_3

    .line 124
    new-instance v0, Landroid/media/AudioAttributes$Builder;

    invoke-direct {v0}, Landroid/media/AudioAttributes$Builder;-><init>()V

    .line 125
    invoke-virtual {v0, v1}, Landroid/media/AudioAttributes$Builder;->setUsage(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v0

    .line 126
    const/4 v2, 0x2

    invoke-virtual {v0, v2}, Landroid/media/AudioAttributes$Builder;->setContentType(I)Landroid/media/AudioAttributes$Builder;

    move-result-object v0

    .line 127
    invoke-virtual {v0}, Landroid/media/AudioAttributes$Builder;->build()Landroid/media/AudioAttributes;

    move-result-object v0

    .line 128
    new-instance v2, Landroid/media/AudioFocusRequest$Builder;

    invoke-direct {v2, v1}, Landroid/media/AudioFocusRequest$Builder;-><init>(I)V

    .line 129
    invoke-virtual {v2, v0}, Landroid/media/AudioFocusRequest$Builder;->setAudioAttributes(Landroid/media/AudioAttributes;)Landroid/media/AudioFocusRequest$Builder;

    move-result-object v0

    new-instance v2, Lcom/waislamah/app/PlaybackService$3;

    invoke-direct {v2, p0}, Lcom/waislamah/app/PlaybackService$3;-><init>(Lcom/waislamah/app/PlaybackService;)V

    .line 130
    invoke-virtual {v0, v2}, Landroid/media/AudioFocusRequest$Builder;->setOnAudioFocusChangeListener(Landroid/media/AudioManager$OnAudioFocusChangeListener;)Landroid/media/AudioFocusRequest$Builder;

    move-result-object v0

    .line 140
    invoke-virtual {v0}, Landroid/media/AudioFocusRequest$Builder;->build()Landroid/media/AudioFocusRequest;

    move-result-object v0

    .line 141
    iput-object v0, p0, Lcom/waislamah/app/PlaybackService;->focusRequest:Ljava/lang/Object;

    .line 142
    iget-object v2, p0, Lcom/waislamah/app/PlaybackService;->audio:Landroid/media/AudioManager;

    invoke-virtual {v2, v0}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioFocusRequest;)I

    move-result v0

    if-ne v0, v1, :cond_2

    goto :goto_0

    :cond_2
    move v1, v3

    :goto_0
    iput-boolean v1, p0, Lcom/waislamah/app/PlaybackService;->hasFocus:Z

    .line 143
    goto :goto_2

    .line 144
    :cond_3
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->audio:Landroid/media/AudioManager;

    new-instance v2, Lcom/waislamah/app/PlaybackService$4;

    invoke-direct {v2, p0}, Lcom/waislamah/app/PlaybackService$4;-><init>(Lcom/waislamah/app/PlaybackService;)V

    const/4 v4, 0x3

    invoke-virtual {v0, v2, v4, v1}, Landroid/media/AudioManager;->requestAudioFocus(Landroid/media/AudioManager$OnAudioFocusChangeListener;II)I

    move-result v0

    if-ne v0, v1, :cond_4

    goto :goto_1

    :cond_4
    move v1, v3

    :goto_1
    iput-boolean v1, p0, Lcom/waislamah/app/PlaybackService;->hasFocus:Z

    .line 155
    :goto_2
    iget-boolean v0, p0, Lcom/waislamah/app/PlaybackService;->hasFocus:Z

    return v0
.end method

.method private startInForeground()V
    .locals 4

    .line 218
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->buildNotification()Landroid/app/Notification;

    move-result-object v0

    .line 220
    :try_start_0
    sget v1, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v2, 0x1d

    const/16 v3, 0x3ea

    if-lt v1, v2, :cond_0

    .line 221
    const/4 v1, 0x2

    invoke-virtual {p0, v3, v0, v1}, Lcom/waislamah/app/PlaybackService;->startForeground(ILandroid/app/Notification;I)V

    goto :goto_0

    .line 223
    :cond_0
    invoke-virtual {p0, v3, v0}, Lcom/waislamah/app/PlaybackService;->startForeground(ILandroid/app/Notification;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 227
    :goto_0
    goto :goto_1

    .line 225
    :catch_0
    move-exception v0

    .line 226
    const-string v1, "Waislamah"

    const-string v2, "playback foreground failed"

    invoke-static {v1, v2, v0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 228
    :goto_1
    return-void
.end method


# virtual methods
.method public onBind(Landroid/content/Intent;)Landroid/os/IBinder;
    .locals 0

    .line 312
    const/4 p1, 0x0

    return-object p1
.end method

.method public onCreate()V
    .locals 2

    .line 82
    invoke-super {p0}, Landroid/app/Service;->onCreate()V

    .line 83
    const-string v0, "audio"

    invoke-virtual {p0, v0}, Lcom/waislamah/app/PlaybackService;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    move-result-object v0

    check-cast v0, Landroid/media/AudioManager;

    iput-object v0, p0, Lcom/waislamah/app/PlaybackService;->audio:Landroid/media/AudioManager;

    .line 84
    new-instance v0, Landroid/media/session/MediaSession;

    const-string v1, "WaislamahPlayback"

    invoke-direct {v0, p0, v1}, Landroid/media/session/MediaSession;-><init>(Landroid/content/Context;Ljava/lang/String;)V

    iput-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    .line 85
    const/4 v1, 0x3

    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setFlags(I)V

    .line 86
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    new-instance v1, Lcom/waislamah/app/PlaybackService$2;

    invoke-direct {v1, p0}, Lcom/waislamah/app/PlaybackService$2;-><init>(Lcom/waislamah/app/PlaybackService;)V

    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setCallback(Landroid/media/session/MediaSession$Callback;)V

    .line 103
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    const/4 v1, 0x1

    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setActive(Z)V

    .line 104
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->ensureChannel()V

    .line 105
    return-void
.end method

.method public onDestroy()V
    .locals 3

    .line 295
    :try_start_0
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    if-eqz v0, :cond_0

    .line 296
    const/4 v1, 0x0

    invoke-virtual {v0, v1}, Landroid/media/session/MediaSession;->setActive(Z)V

    .line 297
    iget-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;

    invoke-virtual {v0}, Landroid/media/session/MediaSession;->release()V

    .line 298
    const/4 v0, 0x0

    iput-object v0, p0, Lcom/waislamah/app/PlaybackService;->session:Landroid/media/session/MediaSession;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 301
    :cond_0
    goto :goto_0

    .line 300
    :catch_0
    move-exception v0

    .line 302
    :goto_0
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->abandonFocus()V

    .line 304
    :try_start_1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    const/16 v1, 0x18

    const/4 v2, 0x1

    if-lt v0, v1, :cond_1

    invoke-virtual {p0, v2}, Lcom/waislamah/app/PlaybackService;->stopForeground(I)V

    goto :goto_1

    .line 305
    :cond_1
    invoke-virtual {p0, v2}, Lcom/waislamah/app/PlaybackService;->stopForeground(Z)V
    :try_end_1
    .catch Ljava/lang/Exception; {:try_start_1 .. :try_end_1} :catch_1

    .line 307
    :goto_1
    goto :goto_2

    .line 306
    :catch_1
    move-exception v0

    .line 308
    :goto_2
    invoke-super {p0}, Landroid/app/Service;->onDestroy()V

    .line 309
    return-void
.end method

.method public onStartCommand(Landroid/content/Intent;II)I
    .locals 7

    .line 170
    const/4 p2, 0x2

    if-nez p1, :cond_0

    return p2

    .line 171
    :cond_0
    invoke-virtual {p1}, Landroid/content/Intent;->getAction()Ljava/lang/String;

    move-result-object p3

    .line 172
    const-string v0, "com.waislamah.app.PLAYBACK_STOP"

    invoke-virtual {v0, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result v0

    const-string v1, "window.__ws&&window.__ws.pause()"

    if-eqz v0, :cond_1

    .line 173
    invoke-static {v1}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    .line 174
    invoke-virtual {p0}, Lcom/waislamah/app/PlaybackService;->stopSelf()V

    .line 175
    return p2

    .line 177
    :cond_1
    const-string p2, "com.waislamah.app.PLAYBACK_PLAY"

    invoke-virtual {p2, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p2

    const-string v0, "window.__ws&&window.__ws.play()"

    const/4 v2, 0x1

    if-eqz p2, :cond_3

    .line 178
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->requestFocus()Z

    move-result p1

    if-eqz p1, :cond_2

    iput-boolean v2, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    .line 179
    :cond_2
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->publish()V

    .line 180
    return v2

    .line 182
    :cond_3
    const-string p2, "com.waislamah.app.PLAYBACK_PAUSE"

    invoke-virtual {p2, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p2

    const/4 v3, 0x0

    if-eqz p2, :cond_4

    .line 183
    iput-boolean v3, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    invoke-static {v1}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->publish()V

    .line 184
    return v2

    .line 186
    :cond_4
    const-string p2, "com.waislamah.app.PLAYBACK_TOGGLE"

    invoke-virtual {p2, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p2

    if-eqz p2, :cond_7

    .line 187
    iget-boolean p1, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    if-eqz p1, :cond_5

    iput-boolean v3, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    invoke-static {v1}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    goto :goto_0

    .line 188
    :cond_5
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->requestFocus()Z

    move-result p1

    if-eqz p1, :cond_6

    iput-boolean v2, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    invoke-static {v0}, Lcom/waislamah/app/PlaybackService;->js(Ljava/lang/String;)V

    .line 189
    :cond_6
    :goto_0
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->publish()V

    .line 190
    return v2

    .line 192
    :cond_7
    const-string p2, "com.waislamah.app.PLAYBACK_PROGRESS"

    invoke-virtual {p2, p3}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    move-result p2

    const-string p3, "playing"

    const-string v0, "duration"

    const-string v1, "position"

    const-wide/16 v3, 0x0

    if-eqz p2, :cond_9

    .line 193
    iget-wide v5, p0, Lcom/waislamah/app/PlaybackService;->position:J

    invoke-virtual {p1, v1, v5, v6}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    move-result-wide v5

    iput-wide v5, p0, Lcom/waislamah/app/PlaybackService;->position:J

    .line 194
    iget-wide v5, p0, Lcom/waislamah/app/PlaybackService;->duration:J

    invoke-virtual {p1, v0, v5, v6}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    move-result-wide v0

    .line 195
    cmp-long p2, v0, v3

    if-lez p2, :cond_8

    iput-wide v0, p0, Lcom/waislamah/app/PlaybackService;->duration:J

    .line 196
    :cond_8
    iget-boolean p2, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    invoke-virtual {p1, p3, p2}, Landroid/content/Intent;->getBooleanExtra(Ljava/lang/String;Z)Z

    move-result p1

    iput-boolean p1, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    .line 197
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->publish()V

    .line 198
    return v2

    .line 202
    :cond_9
    const-string p2, "title"

    invoke-virtual {p1, p2}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object p2

    .line 203
    const-string v5, "sub"

    invoke-virtual {p1, v5}, Landroid/content/Intent;->getStringExtra(Ljava/lang/String;)Ljava/lang/String;

    move-result-object v5

    .line 204
    if-eqz p2, :cond_a

    invoke-virtual {p2}, Ljava/lang/String;->length()I

    move-result v6

    if-lez v6, :cond_a

    iput-object p2, p0, Lcom/waislamah/app/PlaybackService;->title:Ljava/lang/String;

    .line 205
    :cond_a
    if-eqz v5, :cond_b

    invoke-virtual {v5}, Ljava/lang/String;->length()I

    move-result p2

    if-lez p2, :cond_b

    iput-object v5, p0, Lcom/waislamah/app/PlaybackService;->sub:Ljava/lang/String;

    .line 206
    :cond_b
    invoke-virtual {p1, v0, v3, v4}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    move-result-wide v5

    .line 207
    cmp-long p2, v5, v3

    if-lez p2, :cond_c

    iput-wide v5, p0, Lcom/waislamah/app/PlaybackService;->duration:J

    .line 208
    :cond_c
    invoke-virtual {p1, v1, v3, v4}, Landroid/content/Intent;->getLongExtra(Ljava/lang/String;J)J

    move-result-wide v0

    iput-wide v0, p0, Lcom/waislamah/app/PlaybackService;->position:J

    .line 209
    invoke-virtual {p1, p3, v2}, Landroid/content/Intent;->getBooleanExtra(Ljava/lang/String;Z)Z

    move-result p1

    iput-boolean p1, p0, Lcom/waislamah/app/PlaybackService;->playing:Z

    .line 210
    if-eqz p1, :cond_d

    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->requestFocus()Z

    .line 212
    :cond_d
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->startInForeground()V

    .line 213
    invoke-direct {p0}, Lcom/waislamah/app/PlaybackService;->publish()V

    .line 214
    return v2
.end method

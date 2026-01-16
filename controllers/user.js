const express = require("express");
const router = express.Router({ mergeParams: true });
const User = require("../models/user");

// POST /users/:userId/favorite/:mediaId?title="batman"
router.post("/:userId/favorite/:mediaId", async (req, res) => {
  const movie = {
    imdbID: req.params.mediaId,
    title: req.query.title,
  };
  const updatedUser = await User.findByIdAndUpdate(
    req.params.userId,
    {
      favoriteMovie: movie,
    },
    { new: true }
  );

  res.redirect(`/media/${req.params.mediaId}`);
});

// DELETE /users/:userId/favorite/:mediaId
router.delete("/:userId/favorite/:mediaId", async (req, res) => {
  await User.findByIdAndUpdate(req.params.userId, {
    favoriteMovie: null,
  });

  res.redirect(`/media/${req.params.mediaId}`);
});

module.exports = router;
